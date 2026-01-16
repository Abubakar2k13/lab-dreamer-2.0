import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Book, Search, Beaker, Atom, Leaf, Sparkles, Lock, ChevronRight } from 'lucide-react';

interface DiscoveredItem {
  id: string;
  name: string;
  emoji: string;
  type: 'element' | 'compound' | 'physics' | 'biology' | 'discovery';
}

interface EncyclopediaProps {
  discoveries: DiscoveredItem[];
  combinations: Record<string, { name: string; emoji: string }>;
}

type Category = 'all' | 'chemistry' | 'physics' | 'biology' | 'materials' | 'technology' | 'nature' | 'space';

// Categorize combinations
const categoryCombinations: Record<string, Category> = {
  'hydrogen+oxygen': 'chemistry',
  'sodium+chlorine': 'chemistry',
  'carbon+oxygen': 'chemistry',
  'hydrogen+nitrogen': 'chemistry',
  'iron+oxygen': 'chemistry',
  'carbon+hydrogen': 'chemistry',
  'sulfur+oxygen': 'chemistry',
  'nitrogen+oxygen': 'chemistry',
  'silicon+oxygen': 'chemistry',
  'aluminum+oxygen': 'chemistry',
  'magnesium+oxygen': 'chemistry',
  'copper+sulfur': 'chemistry',
  'zinc+oxygen': 'chemistry',
  'phosphorus+oxygen': 'chemistry',
  'water+salt': 'chemistry',
  'water+carbon dioxide': 'chemistry',
  'water+ammonia': 'chemistry',
  'ammonia+water': 'chemistry',
  'salt+water': 'chemistry',
  'carbon dioxide+water': 'chemistry',
  'sulfur dioxide+water': 'chemistry',
  'acid+base': 'chemistry',
  'metal+acid': 'chemistry',
  'oxidizer+fuel': 'chemistry',
  'catalyst+reaction': 'chemistry',
  
  'electricity+magnetism': 'physics',
  'light+lens': 'physics',
  'force+mass': 'physics',
  'heat+water': 'physics',
  'gravity+mass': 'physics',
  'velocity+time': 'physics',
  'pressure+volume': 'physics',
  'electricity+resistance': 'physics',
  'light+prism': 'physics',
  'sound+frequency': 'physics',
  'wave+wave': 'physics',
  'mass+velocity': 'physics',
  'energy+time': 'physics',
  'proton+electron': 'physics',
  'proton+neutron': 'physics',
  'neutron+neutron': 'physics',
  'electron+electron': 'physics',
  'atom+atom': 'physics',
  'molecule+molecule': 'physics',
  'electron+photon': 'physics',
  'photon+atom': 'physics',
  'atom+energy': 'physics',
  'quantum+computing': 'physics',
  
  'cell+mitochondria': 'biology',
  'dna+rna': 'biology',
  'chloroplast+light': 'biology',
  'neuron+electricity': 'biology',
  'enzyme+substrate': 'biology',
  'cell+cell': 'biology',
  'tissue+tissue': 'biology',
  'organ+organ': 'biology',
  'system+system': 'biology',
  'organism+organism': 'biology',
  'population+environment': 'biology',
  'glucose+mitochondria': 'biology',
  'atp+muscle': 'biology',
  'thought+neuron': 'biology',
  'memory+thought': 'biology',
  'bacteria+penicillin': 'biology',
  'virus+vaccine': 'biology',
  'dna+crispr': 'biology',
  'cell+stem': 'biology',
  'life+mutation': 'biology',
  'evolution+time': 'biology',
  
  'glass+metal': 'materials',
  'seawater+heat': 'materials',
  'aluminum oxide+heat': 'materials',
  'carbon+pressure': 'materials',
  'silicon dioxide+metal': 'materials',
  'iron+carbon': 'materials',
  'copper+tin': 'materials',
  'copper+zinc': 'materials',
  'iron+chromium': 'materials',
  'sand+cement': 'materials',
  'mud+heat': 'materials',
  
  'semiconductor+electricity': 'technology',
  'computer chip+electricity': 'technology',
  'computer+computer': 'technology',
  'network+network': 'technology',
  'laser+fiber optic': 'technology',
  'computer+intelligence': 'technology',
  'ai+robot': 'technology',
  'steam+pressure': 'technology',
  'engine+wheel': 'technology',
  'technology+intelligence': 'technology',
  'rocket+satellite': 'technology',
  
  'water+rock': 'nature',
  'erosion+time': 'nature',
  'heat+rock': 'nature',
  'magma+surface': 'nature',
  'lava+water': 'nature',
  'pressure+rock': 'nature',
  'water+heat': 'nature',
  'evaporation+cold': 'nature',
  'cloud+cloud': 'nature',
  'storm cloud+electricity': 'nature',
  'cloud+cold': 'nature',
  'cloud+gravity': 'nature',
  'rain+sun': 'nature',
  'cold+water': 'nature',
  'ice+pressure': 'nature',
  'seed+water': 'nature',
  'sprout+sun': 'nature',
  'plant+time': 'nature',
  
  'plasma+magnetism': 'space',
  'fusion+hydrogen': 'space',
  'star+gravity': 'space',
  'black hole+star': 'space',
  'galaxy+galaxy': 'space',
  'star+star': 'space',
  'star+planet': 'space',
  'explosion+vehicle': 'space',
  'rocket+star': 'space',
  'space travel+ai': 'space',
  'space station+life': 'space',
  'sun+earth': 'space',
};

const categoryInfo: Record<Category, { name: string; icon: typeof Beaker; color: string }> = {
  all: { name: 'All', icon: Book, color: 'text-foreground' },
  chemistry: { name: 'Chemistry', icon: Beaker, color: 'text-green-500' },
  physics: { name: 'Physics', icon: Atom, color: 'text-blue-500' },
  biology: { name: 'Biology', icon: Leaf, color: 'text-emerald-500' },
  materials: { name: 'Materials', icon: Sparkles, color: 'text-orange-500' },
  technology: { name: 'Technology', icon: Atom, color: 'text-purple-500' },
  nature: { name: 'Nature', icon: Leaf, color: 'text-cyan-500' },
  space: { name: 'Space', icon: Sparkles, color: 'text-indigo-500' },
};

export const DiscoveryEncyclopedia = ({ discoveries, combinations }: EncyclopediaProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');

  const discoveredNames = useMemo(() => 
    new Set(discoveries.map(d => d.name.toLowerCase())),
    [discoveries]
  );

  const combinationEntries = useMemo(() => {
    return Object.entries(combinations).map(([key, result]) => {
      const [item1, item2] = key.split('+');
      const category = categoryCombinations[key] || 'all';
      const isDiscovered = discoveredNames.has(result.name.toLowerCase());
      
      return {
        key,
        item1: item1.charAt(0).toUpperCase() + item1.slice(1),
        item2: item2.charAt(0).toUpperCase() + item2.slice(1),
        result: result.name,
        emoji: result.emoji,
        category,
        isDiscovered
      };
    });
  }, [combinations, discoveredNames]);

  const filteredCombinations = useMemo(() => {
    return combinationEntries.filter(entry => {
      const matchesSearch = searchQuery === '' || 
        entry.result.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.item1.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.item2.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === 'all' || entry.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [combinationEntries, searchQuery, selectedCategory]);

  const stats = useMemo(() => {
    const total = combinationEntries.length;
    const discovered = combinationEntries.filter(e => e.isDiscovered).length;
    return { total, discovered, percent: Math.round((discovered / total) * 100) };
  }, [combinationEntries]);

  const categoryCounts = useMemo(() => {
    const counts: Record<Category, { total: number; discovered: number }> = {
      all: { total: 0, discovered: 0 },
      chemistry: { total: 0, discovered: 0 },
      physics: { total: 0, discovered: 0 },
      biology: { total: 0, discovered: 0 },
      materials: { total: 0, discovered: 0 },
      technology: { total: 0, discovered: 0 },
      nature: { total: 0, discovered: 0 },
      space: { total: 0, discovered: 0 },
    };

    combinationEntries.forEach(entry => {
      counts.all.total++;
      if (entry.isDiscovered) counts.all.discovered++;
      
      if (entry.category in counts) {
        counts[entry.category as Category].total++;
        if (entry.isDiscovered) counts[entry.category as Category].discovered++;
      }
    });

    return counts;
  }, [combinationEntries]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Book className="w-4 h-4 mr-2" />
          Encyclopedia
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Book className="w-5 h-5 text-primary" />
              Discovery Encyclopedia
            </div>
            <Badge variant="secondary">
              {stats.discovered}/{stats.total} ({stats.percent}%)
            </Badge>
          </DialogTitle>
        </DialogHeader>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search combinations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Category Tabs */}
        <Tabs value={selectedCategory} onValueChange={(v) => setSelectedCategory(v as Category)}>
          <TabsList className="grid grid-cols-4 md:grid-cols-8 h-auto">
            {Object.entries(categoryInfo).map(([key, info]) => {
              const Icon = info.icon;
              const count = categoryCounts[key as Category];
              return (
                <TabsTrigger 
                  key={key} 
                  value={key}
                  className="flex flex-col gap-1 py-2 px-1 text-xs"
                >
                  <Icon className={`w-4 h-4 ${info.color}`} />
                  <span className="hidden md:inline">{info.name}</span>
                  <span className="text-[10px] text-muted-foreground">
                    {count.discovered}/{count.total}
                  </span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          <TabsContent value={selectedCategory} className="mt-4">
            <ScrollArea className="h-[45vh]">
              <div className="space-y-2 pr-4">
                {filteredCombinations.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Book className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No combinations found</p>
                  </div>
                ) : (
                  filteredCombinations.map((entry) => (
                    <div
                      key={entry.key}
                      className={`flex items-center gap-3 p-3 rounded-lg border ${
                        entry.isDiscovered 
                          ? 'bg-primary/5 border-primary/20' 
                          : 'bg-muted/30 border-muted'
                      }`}
                    >
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <span className="text-sm font-medium truncate">{entry.item1}</span>
                        <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium truncate">{entry.item2}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {entry.isDiscovered ? (
                          <>
                            <span className="text-lg">{entry.emoji}</span>
                            <span className="text-sm font-bold text-primary">{entry.result}</span>
                          </>
                        ) : (
                          <>
                            <Lock className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground italic">???</span>
                          </>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
