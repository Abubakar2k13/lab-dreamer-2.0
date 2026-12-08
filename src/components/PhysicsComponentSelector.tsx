import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { PhysicsComponent, PhysicsCategory } from '@/types/physicsComponent';
import { searchPhysicsComponents, getPhysicsComponentsByCategory } from '@/lib/physicsComponents';
import { Search, Zap, Gauge, Wind, Activity, Lightbulb, Droplets, type LucideIcon } from 'lucide-react';

interface PhysicsComponentSelectorProps {
  onSelectComponent: (component: PhysicsComponent) => void;
  selectedComponents: PhysicsComponent[];
}

const categoryIcons: Record<PhysicsCategory, LucideIcon> = {
  forces: Gauge,
  energy: Zap,
  motion: Activity,
  circuits: Activity,
  electromagnetism: Lightbulb,
  optics: Lightbulb,
  thermodynamics: Droplets
};

const categoryColors: Record<PhysicsCategory, string> = {
  forces: 'bg-blue-500',
  energy: 'bg-yellow-500',
  motion: 'bg-green-500',
  circuits: 'bg-purple-500',
  electromagnetism: 'bg-orange-500',
  optics: 'bg-pink-500',
  thermodynamics: 'bg-red-500'
};

export function PhysicsComponentSelector({ onSelectComponent, selectedComponents }: PhysicsComponentSelectorProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<PhysicsCategory | null>(null);
  const [selectedComponent, setSelectedComponent] = useState<PhysicsComponent | null>(null);

  const categories: { value: PhysicsCategory; label: string }[] = [
    { value: 'forces', label: 'Forces' },
    { value: 'energy', label: 'Energy' },
    { value: 'motion', label: 'Motion' },
    { value: 'circuits', label: 'Circuits' },
    { value: 'electromagnetism', label: 'Electromagnetism' },
    { value: 'optics', label: 'Optics' },
    { value: 'thermodynamics', label: 'Thermodynamics' }
  ];

  const filteredComponents = searchQuery
    ? searchPhysicsComponents(searchQuery).filter(c => !selectedCategory || c.category === selectedCategory)
    : selectedCategory
    ? getPhysicsComponentsByCategory(selectedCategory)
    : [];

  const isSelected = (component: PhysicsComponent) => 
    selectedComponents.some(c => c.id === component.id);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Search className="w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search physics components..."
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

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-[400px] overflow-y-auto">
        {filteredComponents.map((component) => {
          const Icon = categoryIcons[component.category];
          const selected = isSelected(component);
          
          return (
            <Card
              key={component.id}
              className={`cursor-pointer transition-all hover:shadow-lg ${
                selected ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => {
                setSelectedComponent(component);
                onSelectComponent(component);
              }}
            >
              <CardContent className="p-4">
                <div className="flex flex-col items-center text-center space-y-2">
                  <div className={`w-12 h-12 rounded-lg ${categoryColors[component.category]} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  {component.symbol && (
                    <div className="text-2xl font-bold text-muted-foreground">
                      {component.symbol}
                    </div>
                  )}
                  <div className="font-medium text-sm">{component.name}</div>
                  {component.units && (
                    <Badge variant="secondary" className="text-xs">
                      {component.units}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredComponents.length === 0 && (searchQuery || selectedCategory) && (
        <div className="text-center py-8 text-muted-foreground">
          <Wind className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>No components found</p>
        </div>
      )}
    </div>
  );
}
