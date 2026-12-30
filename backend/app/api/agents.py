from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.api.auth import get_current_user
from app.models.auth import User
from app.models.agent import Agent
from app.schemas.agent import AgentCreate, AgentUpdate, AgentResponse

router = APIRouter()

@router.post("/", response_model=AgentResponse)
def create_agent(
    agent_in: AgentCreate, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    db_agent = Agent(
        organization_id=current_user.organization_id,
        name=agent_in.name,
        voice_type=agent_in.voice_type,
        language=agent_in.language,
        system_prompt=agent_in.system_prompt,
        greeting_message=agent_in.greeting_message,
        twilio_number=agent_in.twilio_number,
        is_active=agent_in.is_active
    )
    db.add(db_agent)
    db.commit()
    db.refresh(db_agent)
    return db_agent

@router.get("/", response_model=List[AgentResponse])
def list_agents(
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    return db.query(Agent).filter(Agent.organization_id == current_user.organization_id).all()

@router.get("/{agent_id}", response_model=AgentResponse)
def get_agent(
    agent_id: str, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    agent = db.query(Agent).filter(
        Agent.id == agent_id, 
        Agent.organization_id == current_user.organization_id
    ).first()
    if not agent:
        raise HTTPException(status_code=404, detail="Agent not found")
    return agent

@router.put("/{agent_id}", response_model=AgentResponse)
def update_agent(
    agent_id: str, 
    agent_in: AgentUpdate, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    agent = db.query(Agent).filter(
        Agent.id == agent_id, 
        Agent.organization_id == current_user.organization_id
    ).first()
    if not agent:
        raise HTTPException(status_code=404, detail="Agent not found")
    
    update_data = agent_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(agent, field, value)
        
    db.commit()
    db.refresh(agent)
    return agent

@router.delete("/{agent_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_agent(
    agent_id: str, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    agent = db.query(Agent).filter(
        Agent.id == agent_id, 
        Agent.organization_id == current_user.organization_id
    ).first()
    if not agent:
        raise HTTPException(status_code=404, detail="Agent not found")
    db.delete(agent)
    db.commit()
    return None
