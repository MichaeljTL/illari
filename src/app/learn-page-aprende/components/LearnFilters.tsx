'use client';

import React, { useState } from 'react';
import { Search } from 'lucide-react';

const filters = [
  { id: 'filter-todos', label: 'Todos', value: 'all' },
  { id: 'filter-principiante', label: 'Principiante', value: 'beginner' },
  { id: 'filter-basico', label: 'Básico', value: 'intermediate' },
  { id: 'filter-completados', label: 'Completados', value: 'completed' },
  { id: 'filter-pendientes', label: 'Pendientes', value: 'pending' },
];

interface LearnFiltersProps {
  onFilterChange?: (filter: string) => void;
  onSearch?: (query: string) => void;
}

export default function LearnFilters({ onFilterChange, onSearch }: LearnFiltersProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handleFilter = (value: string) => {
    setActiveFilter(value);
    onFilterChange?.(value);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    onSearch?.(e.target.value);
  };

  return (
    <div className="sticky top-16 z-30 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16 py-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-xs">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearch}
              placeholder="Buscar módulo..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-150"
            />
          </div>

          {/* Filter chips */}
          <div className="flex items-center gap-2 flex-wrap">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => handleFilter(filter.value)}
                className={`px-4 py-2 rounded-full text-sm font-600 transition-all duration-150 ${
                  activeFilter === filter.value
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-card border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}