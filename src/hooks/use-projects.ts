import { useState, useEffect } from 'react';
import type { Project } from '../types';
import { initialProjects } from '../data/mock';

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('portfolio-projects');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Project[];
        // Filter out old initial IDs ('1', '2') that are no longer present in initialProjects
        const oldInitialIds = new Set(['1', '2', '3', '4', '5', '6', 'pos-pkl']);
        
        // Keep custom user-added projects from admin (IDs not in oldInitialIds)
        const customProjects = parsed.filter(p => !oldInitialIds.has(p.id));
        
        // Combine current initialProjects + user custom projects
        return [...initialProjects, ...customProjects];
      } catch {
        return initialProjects;
      }
    }
    return initialProjects;
  });

  useEffect(() => {
    localStorage.setItem('portfolio-projects', JSON.stringify(projects));
  }, [projects]);

  const addProject = (project: Omit<Project, 'id'>) => {
    const newProject = {
      ...project,
      id: Date.now().toString(),
    };
    setProjects(prev => [newProject, ...prev]);
  };

  const updateProject = (id: string, updatedFields: Partial<Project>) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updatedFields } : p));
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  return { projects, addProject, updateProject, deleteProject };
}
