import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { BiologyComponent, BiologyCategory } from '@/types/biologyComponent';
import { searchBiologyComponents, getBiologyComponentsByCategory } from '@/lib/biologyComponents';
import { Search, Microscope, Dna, Heart, TreePine, Beaker, type LucideIcon } from 'lucide-react';

interface BiologyComponentSelectorProps {
  onSelectComponent: (component: BiologyComponent) => void;
  selectedComponents: BiologyComponent[];
}

const categoryIcons: Record<BiologyCategory, LucideIcon> = {
  organisms: TreePine,
  cells: Microscope,
  genetics: Dna,
  anatomy: Heart,
  ecology: TreePine,
  biochemistry: Beaker
};

const categoryColors: Record<BiologyCategory, string> = {
  organisms: 'bg-green-500',
  cells: 'bg-blue-500',
  genetics: 'bg-purple-500',
  anatomy: 'bg-red-500',
  ecology: 'bg-emerald-500',
  biochemistry: 'bg-orange-500'
};

export function BiologyComponentSelector({ onSelectComponent, selectedComponents }: BiologyComponentSelectorProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<BiologyCategory | null>(null);

  const categories: { value: BiologyCategory; label: string }[] = [
    { value: 'organisms', label: 'Organisms' },
    { value: 'cells', label: 'Cells' },
    { value: 'genetics', label: 'Genetics' },
    { value: 'anatomy', label: 'Anatomy' },
    { value: 'ecology', label: 'Ecology' },
    { value: 'biochemistry', label: 'Biochemistry' }
  ];

  const filteredComponents = searchQuery
    ? searchBiologyComponents(searchQuery).filter(c => !selectedCategory || c.category === selectedCategory)
    : selectedCategory
    ? getBiologyComponentsByCategory(selectedCategory)
    : [];

  const isSelected = (component: BiologyComponent) => 
    selectedComponents.some(c => c.id === component.id);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Search className="w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search biology components..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const Icon = categoryIcons[cat.value];
          return (
            <Badge
              key={cat.value}
              variant={selectedCategory === cat.value ? 'default' : 'outline'}
              className="cursor-pointer hover:bg-accent"
              onClick={() => setSelectedCategory(selectedCategory === cat.value ? null : cat.value)}
            >
              <Icon className="w-3 h-3 mr-1" />
              {cat.label}
            </Badge>
          );
        })}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-[400px] overflow-y-auto">
        {filteredComponents.map((component) => {
          const Icon = categoryIcons[component.category];
          const selected = isSelected(component);
          
          return (
            <Card
              key={component.id}
              className={`cursor-pointer transition-all hover:shadow-lg ${
                selected ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => onSelectComponent(component)}
            >
              <CardContent className="p-4">
                <div className="flex flex-col space-y-2">
                  <div className={`w-10 h-10 rounded-lg ${categoryColors[component.category]} flex items-center justify-center mb-2`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="font-medium text-sm">{component.name}</div>
                  {component.scientificName && (
                    <div className="text-xs italic text-muted-foreground">
                      {component.scientificName}
                    </div>
                  )}
                  <Badge variant="secondary" className="text-xs w-fit">
                    {component.category}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredComponents.length === 0 && (searchQuery || selectedCategory) && (
        <div className="text-center py-8 text-muted-foreground">
          <Microscope className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>No components found</p>
        </div>
      )}
    </div>
  );
}
