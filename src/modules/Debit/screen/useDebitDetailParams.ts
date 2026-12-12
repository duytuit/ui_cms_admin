import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Helper } from "utils/helper";

export function useDebitDetailParams(pageSize = 20) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [paramsPaginator, setParamsPaginator] = useState(() => ({
    fromDate: searchParams.get("fromDate") ?? Helper.lastWeekString(),
    toDate: searchParams.get("toDate") ?? Helper.toDayString(),
    pageNum: 1,
    pageSize,
    first: 0,
    render: false,
    keyword: "",
  }));

  useEffect(() => {
    const next = new URLSearchParams(searchParams);
    const project = localStorage.getItem("project");
    if (project) next.set("projectId", JSON.parse(project).projectId);
    Object.entries(paramsPaginator).forEach(([key, value]) => {
      next.set(key, String(value ?? ""));
    });
    if (next.toString() !== searchParams.toString()) {
      setSearchParams(next, { replace: true });
    }
  }, [paramsPaginator, searchParams, setSearchParams]);

  return [paramsPaginator, setParamsPaginator] as const;
}
