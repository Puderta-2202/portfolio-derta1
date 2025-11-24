// Custom hooks untuk portfolio data dengan loading states dan error handling
import { useState, useEffect } from 'react';
import { 
  PersonalInfo, 
  SocialLink, 
  Skill, 
  SkillCategory, 
  Project, 
  ProjectCategory,
  Technology,
  Experience, 
  Certification,
  Testimonial,
  PaginatedResponse
} from '../types/portfolio';
import { apiService } from '../services/api';

// Generic hook untuk API calls dengan loading dan error states
function useApiData<T>(
  fetchFunction: () => Promise<T>,
  dependencies: any[] = []
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        const result = await fetchFunction();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, dependencies);

  const refetch = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchFunction();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, refetch };
}

// Hook untuk personal info
export function usePersonalInfo() {
  return useApiData(() => apiService.getPersonalInfo());
}

// Hook untuk social links
export function useSocialLinks() {
  return useApiData(() => apiService.getSocialLinks());
}

// Hook untuk skills
export function useSkills() {
  return useApiData(() => apiService.getSkills());
}

// Hook untuk skill categories dengan skills
export function useSkillsByCategory() {
  return useApiData(() => apiService.getSkillsByCategory());
}

// Hook untuk technologies
export function useTechnologies() {
  return useApiData(() => apiService.getTechnologies());
}

// Hook untuk projects dengan pagination
export function useProjects(params?: {
  category?: string;
  featured?: boolean;
  status?: string;
  page?: number;
  per_page?: number;
}) {
  const [projects, setProjects] = useState<PaginatedResponse<Project> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProjects() {
      try {
        setLoading(true);
        setError(null);
        const result = await apiService.getProjects(params);
        setProjects(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch projects');
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, [
    params?.category, 
    params?.featured, 
    params?.status, 
    params?.page, 
    params?.per_page
  ]);

  return { 
    projects, 
    loading, 
    error, 
    refetch: () => fetchProjects() 
  };
}

// Hook untuk featured projects
export function useFeaturedProjects() {
  return useApiData(() => apiService.getFeaturedProjects());
}

// Hook untuk project categories
export function useProjectCategories() {
  return useApiData(() => apiService.getProjectCategories());
}

// Hook untuk single project
export function useProject(id: number) {
  return useApiData(() => apiService.getProject(id), [id]);
}

// Hook untuk experiences
export function useExperiences() {
  return useApiData(() => apiService.getExperiences());
}

// Hook untuk certifications
export function useCertifications() {
  return useApiData(() => apiService.getCertifications());
}

// Hook untuk testimonials
export function useTestimonials(featured?: boolean) {
  return useApiData(() => apiService.getTestimonials(featured), [featured]);
}

// Hook untuk contact form submission
export function useContactForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const submitForm = async (data: any) => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(false);
      
      await apiService.sendContactMessage(data);
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setError(null);
    setSuccess(false);
    setLoading(false);
  };

  return { submitForm, loading, error, success, reset };
}

// Hook untuk portfolio overview (untuk dashboard atau stats)
export function usePortfolioOverview() {
  const personalInfo = usePersonalInfo();
  const projects = useFeaturedProjects();
  const skills = useSkills();
  const experiences = useExperiences();
  const testimonials = useTestimonials(true);

  const loading = 
    personalInfo.loading || 
    projects.loading || 
    skills.loading || 
    experiences.loading || 
    testimonials.loading;

  const error = 
    personalInfo.error || 
    projects.error || 
    skills.error || 
    experiences.error || 
    testimonials.error;

  return {
    personalInfo: personalInfo.data,
    projects: projects.data,
    skills: skills.data,
    experiences: experiences.data,
    testimonials: testimonials.data,
    loading,
    error,
    refetch: () => {
      personalInfo.refetch();
      projects.refetch();
      skills.refetch();
      experiences.refetch();
      testimonials.refetch();
    }
  };
}