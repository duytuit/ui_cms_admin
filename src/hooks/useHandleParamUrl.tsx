import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export const useHandleParamUrl = () => {
  const [, setSearchParams] = useSearchParams();
  const project = localStorage.getItem("project");
  useEffect(() => {
    if (project) {
        const _project = JSON.parse(project);
        setSearchParams((current) => {
            const params = new URLSearchParams(current);
            params.set("projectId", String(_project.projectId));
            return params;
        });
    }
  }, [project, setSearchParams]);
 
  const handleParamUrl = (param: any) => {
    if (project) {
      const _project = JSON.parse(project);
      setSearchParams({
        projectId: _project.projectId,...param,
      });
    }
  };

  return { handleParamUrl };
};
