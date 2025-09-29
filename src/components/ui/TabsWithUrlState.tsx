import { useSearchParams, useNavigate } from 'react-router';
import { useState, useEffect, type ReactNode } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './Tabs';

export interface TabConfig {
  value: string;
  label: string;
  content: ReactNode;
  tooltip?: string;
}

interface TabsWithUrlStateProps {
  tabs: TabConfig[];
  defaultTab: string;
  basePath?: string;
  queryParam?: string;
  className?: string;
}

export function TabsWithUrlState({
  tabs,
  defaultTab,
  basePath = '',
  queryParam = 'tab',
  className = '',
}: TabsWithUrlStateProps) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeTab = mounted
    ? (searchParams.get(queryParam) as string) || defaultTab
    : defaultTab;

  const handleTabChange = (value: string) => {
    const newSearchParams = new URLSearchParams(searchParams.toString());
    newSearchParams.set(queryParam, value);
    
    const newUrl = basePath 
      ? `${basePath}?${newSearchParams.toString()}`
      : `?${newSearchParams.toString()}`;
    
    navigate(newUrl);
  };

  return (
    <div className={className}>
      <Tabs value={activeTab} onValueChange={handleTabChange}>
        <TabsList>
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              isActive={activeTab === tab.value}
              onClick={() => handleTabChange(tab.value)}
              tooltip={tab.tooltip}
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="mt-8">
            {activeTab === tab.value ? tab.content : null}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}