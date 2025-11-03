import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, X } from 'lucide-react';
import { Experiment, ExperimentCategory } from '@/types/experiment';
import { Button } from '@/components/ui/button';

interface ExperimentSearchProps {
  experiments: Experiment[];
  onFilteredResults: (filtered: Experiment[]) => void;
}

export function ExperimentSearch({ experiments, onFilteredResults }: ExperimentSearchProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ExperimentCategory | null>(null);

  const categories: { value: ExperimentCategory; label: string; color: string }[] = [
    { value: 'biology', label: 'Biology', color: 'bg-green-500' },
    { value: 'chemistry', label: 'Chemistry', color: 'bg-blue-500' },
    { value: 'physics', label: 'Physics', color: 'bg-purple-500' }
  ];

  const handleSearch = (query: string, category: ExperimentCategory | null) => {
    let filtered = experiments;

    if (category) {
      filtered = filtered.filter(exp => exp.category === category);
    }

    if (query) {
      const lowerQuery = query.toLowerCase();
      filtered = filtered.filter(exp =>
        exp.title.toLowerCase().includes(lowerQuery) ||
        exp.description.toLowerCase().includes(lowerQuery) ||
        exp.materials.some(m => m.toLowerCase().includes(lowerQuery)) ||
        exp.steps.some(s => s.toLowerCase().includes(lowerQuery))
      );
    }

    onFilteredResults(filtered);
  };

  const handleQueryChange = (query: string) => {
    setSearchQuery(query);
    handleSearch(query, selectedCategory);
  };

  const handleCategoryToggle = (category: ExperimentCategory) => {
    const newCategory = selectedCategory === category ? null : category;
    setSelectedCategory(newCategory);
    handleSearch(searchQuery, newCategory);
  };

  const handleClear = () => {
    setSearchQuery('');
    setSelectedCategory(null);
    onFilteredResults(experiments);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search experiments by title, description, materials, or steps..."
            value={searchQuery}
            onChange={(e) => handleQueryChange(e.target.value)}
            className="pl-10 pr-10"
          />
          {(searchQuery || selectedCategory) && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2 transform -translate-y-1/2 h-7 w-7"
              onClick={handleClear}
            >
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <Badge
            key={cat.value}
            variant={selectedCategory === cat.value ? 'default' : 'outline'}
            className="cursor-pointer hover:bg-accent"
            onClick={() => handleCategoryToggle(cat.value)}
          >
            {cat.label}
          </Badge>
        ))}
      </div>
    </div>
  );
}
