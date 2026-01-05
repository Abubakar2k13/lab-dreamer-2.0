import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { CombinationArea } from '@/components/CombinationArea';
import { CombinableItem } from '@/lib/combinations';
import { elements } from '@/lib/elements';
import { compounds } from '@/lib/compounds';
import { physicsComponents } from '@/lib/physicsComponents';
import { biologyComponents } from '@/lib/biologyComponents';
import { ArrowLeft, Beaker, Atom, Dna, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FreeMode() {
  const [item1, setItem1] = useState<CombinableItem | null>(null);
  const [item2, setItem2] = useState<CombinableItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSelectItem = (item: CombinableItem) => {
    if (!item1) {
      setItem1(item);
    } else if (!item2) {
      setItem2(item);
    } else {
      // Replace item1 and shift item2 to item1
      setItem1(item2);
      setItem2(item);
    }
  };

  const handleClear = () => {
    setItem1(null);
    setItem2(null);
  };

  // Convert elements and compounds to combinable items
  const chemistryItems: CombinableItem[] = [
    ...elements.map(el => ({
      id: el.symbol,
      name: el.name,
      type: 'element' as const,
      emoji: '⚛️'
    })),
    ...compounds.map(comp => ({
      id: comp.id,
      name: comp.name,
      type: 'element' as const,
      emoji: comp.emoji
    }))
  ];

  // Convert physics components to combinable items
  const physicsItems: CombinableItem[] = physicsComponents.map(comp => ({
    id: comp.id,
    name: comp.name,
    type: 'physics',
    emoji: '⚡'
  }));

  // Convert biology components to combinable items
  const biologyItems: CombinableItem[] = biologyComponents.map(comp => ({
    id: comp.id,
    name: comp.name,
    type: 'biology',
    emoji: '🧬'
  }));

  // Filter items based on search
  const filterItems = (items: CombinableItem[]) => {
    if (!searchQuery) return items;
    const query = searchQuery.toLowerCase();
    return items.filter(item => item.name.toLowerCase().includes(query));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-4 sm:py-8">
        <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
          <Link to="/">
            <Button variant="outline" size="icon" className="flex-shrink-0">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Free Mode Laboratory
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground mt-1 sm:mt-2">
              Combine elements, physics forces, and biology components to discover new reactions!
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:gap-6">
          <CombinationArea item1={item1} item2={item2} onClear={handleClear} />

          <Card>
            <CardHeader className="pb-3 sm:pb-6">
              <CardTitle className="text-lg sm:text-xl">Select Components to Combine</CardTitle>
              <div className="flex items-center gap-2 mt-3 sm:mt-4">
                <Search className="w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search components..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1"
                />
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="chemistry" className="w-full">
                <TabsList className="grid w-full grid-cols-3 text-xs sm:text-sm">
                  <TabsTrigger value="chemistry" className="px-2 sm:px-4">
                    <Beaker className="w-4 h-4 sm:mr-2" />
                    <span className="hidden sm:inline">Chemistry</span>
                  </TabsTrigger>
                  <TabsTrigger value="physics" className="px-2 sm:px-4">
                    <Atom className="w-4 h-4 sm:mr-2" />
                    <span className="hidden sm:inline">Physics</span>
                  </TabsTrigger>
                  <TabsTrigger value="biology" className="px-2 sm:px-4">
                    <Dna className="w-4 h-4 sm:mr-2" />
                    <span className="hidden sm:inline">Biology</span>
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="chemistry" className="mt-4">
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 max-h-[300px] sm:max-h-[400px] overflow-y-auto">
                    {filterItems(chemistryItems).map(item => (
                      <Button
                        key={item.id}
                        variant="outline"
                        className="h-auto flex flex-col items-center p-2 sm:p-3 hover:bg-primary/10 hover:border-primary"
                        onClick={() => handleSelectItem(item)}
                      >
                        <span className="text-xl sm:text-2xl mb-1">{item.emoji}</span>
                        <span className="text-[10px] sm:text-xs text-center truncate w-full">{item.name}</span>
                      </Button>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="physics" className="mt-4">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-[400px] overflow-y-auto">
                    {filterItems(physicsItems).map(item => (
                      <Button
                        key={item.id}
                        variant="outline"
                        className="h-auto flex flex-col items-center p-4 hover:bg-primary/10 hover:border-primary"
                        onClick={() => handleSelectItem(item)}
                      >
                        <span className="text-3xl mb-2">{item.emoji}</span>
                        <span className="text-sm text-center font-medium">{item.name}</span>
                      </Button>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="biology" className="mt-4">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-[400px] overflow-y-auto">
                    {filterItems(biologyItems).map(item => (
                      <Button
                        key={item.id}
                        variant="outline"
                        className="h-auto flex flex-col items-center p-4 hover:bg-primary/10 hover:border-primary"
                        onClick={() => handleSelectItem(item)}
                      >
                        <span className="text-3xl mb-2">{item.emoji}</span>
                        <span className="text-sm text-center font-medium">{item.name}</span>
                      </Button>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <Card className="bg-primary/5">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Badge variant="secondary">💡 Tip</Badge>
                <div className="text-sm text-muted-foreground">
                  Try combining reactive elements like Hydrogen + Oxygen for explosive results! 
                  Mix chemistry with physics (like Water + Heat) or biology (like Oxygen + Mitochondria) 
                  to discover new reactions.
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
