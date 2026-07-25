import { useState, useEffect } from 'react';
import type { Project } from '../types';
import { initialProjects } from '../data/mock';

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('portfolio-projects');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Project[];
        const parsedMap = new Map(parsed.map(p => [p.id, p]));
        
        // Combine parsed with initialProjects (to ensure new mock projects appear)
        const combined = [...parsed];
        initialProjects.forEach(p => {
          if (!parsedMap.has(p.id)) {
            combined.push(p);
          }
        });
        return combined;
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
