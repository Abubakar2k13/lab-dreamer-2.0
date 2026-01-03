import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Search, Sparkles, X, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { elements } from '@/lib/elements';
import { compounds } from '@/lib/compounds';
import { physicsComponents } from '@/lib/physicsComponents';
import { biologyComponents } from '@/lib/biologyComponents';
import { cn } from '@/lib/utils';

interface DiscoveredItem {
  id: string;
  name: string;
  emoji: string;
  isNew?: boolean;
  type: 'element' | 'compound' | 'physics' | 'biology' | 'discovery';
}

interface DraggableItem {
  item: DiscoveredItem;
  x: number;
  y: number;
  id: string;
}

// Scientific combinations that create new discoveries
const scientificCombinations: Record<string, { name: string; emoji: string }> = {
  // Chemistry combinations
  'hydrogen+oxygen': { name: 'Water', emoji: '💧' },
  'sodium+chlorine': { name: 'Salt', emoji: '🧂' },
  'carbon+oxygen': { name: 'Carbon Dioxide', emoji: '💨' },
  'hydrogen+nitrogen': { name: 'Ammonia', emoji: '🧪' },
  'iron+oxygen': { name: 'Rust', emoji: '🦀' },
  'carbon+hydrogen': { name: 'Methane', emoji: '⛽' },
  'sulfur+oxygen': { name: 'Sulfur Dioxide', emoji: '🌋' },
  'calcium+carbon': { name: 'Calcium Carbite', emoji: '�ite' },
  'water+salt': { name: 'Seawater', emoji: '🌊' },
  'water+carbon dioxide': { name: 'Soda', emoji: '🥤' },
  
  // Physics combinations
  'electricity+magnetism': { name: 'Electromagnetic Field', emoji: '📡' },
  'light+lens': { name: 'Focus', emoji: '🔍' },
  'force+mass': { name: 'Acceleration', emoji: '🚀' },
  'heat+water': { name: 'Steam', emoji: '♨️' },
  'gravity+mass': { name: 'Weight', emoji: '⚖️' },
  'velocity+time': { name: 'Distance', emoji: '📏' },
  'pressure+volume': { name: 'Gas Law', emoji: '🎈' },
  
  // Biology combinations
  'cell+mitochondria': { name: 'Energy', emoji: '⚡' },
  'dna+rna': { name: 'Protein Synthesis', emoji: '🔬' },
  'chloroplast+light': { name: 'Glucose', emoji: '🍬' },
  'neuron+electricity': { name: 'Thought', emoji: '💭' },
  'enzyme+substrate': { name: 'Product', emoji: '📦' },
  
  // Cross-discipline discoveries
  'water+electricity': { name: 'Electrolysis', emoji: '⚡💧' },
  'dna+radiation': { name: 'Mutation', emoji: '🧬✨' },
  'steam+pressure': { name: 'Engine', emoji: '🚂' },
  'engine+wheel': { name: 'Vehicle', emoji: '🚗' },
  'glucose+mitochondria': { name: 'ATP', emoji: '🔋' },
  'atp+muscle': { name: 'Movement', emoji: '🏃' },
  'thought+neuron': { name: 'Memory', emoji: '🧠' },
  'memory+thought': { name: 'Intelligence', emoji: '🎓' },
  'intelligence+energy': { name: 'Innovation', emoji: '💡' },
  'innovation+engine': { name: 'Technology', emoji: '🤖' },
  'technology+intelligence': { name: 'AI', emoji: '🤖✨' },
  
  // More discoveries
  'seawater+heat': { name: 'Salt Crystal', emoji: '💎🧂' },
  'salt crystal+light': { name: 'Prism', emoji: '🌈' },
  'focus+light': { name: 'Laser', emoji: '🔴' },
  'laser+energy': { name: 'Plasma', emoji: '✨' },
  'plasma+magnetism': { name: 'Fusion', emoji: '☀️' },
  'fusion+hydrogen': { name: 'Star', emoji: '⭐' },
  'star+gravity': { name: 'Black Hole', emoji: '🕳️' },
  'black hole+star': { name: 'Galaxy', emoji: '🌌' },
  'galaxy+galaxy': { name: 'Universe', emoji: '🌌✨' },
  
  // More science fun
  'soda+acceleration': { name: 'Explosion', emoji: '💥' },
  'explosion+vehicle': { name: 'Rocket', emoji: '🚀' },
  'rocket+star': { name: 'Space Travel', emoji: '🛸' },
  'space travel+ai': { name: 'Space Colony', emoji: '🏘️🌌' },
  
  // Biology + Chemistry
  'water+cell': { name: 'Life', emoji: '🌱' },
  'life+mutation': { name: 'Evolution', emoji: '🦎' },
  'evolution+time': { name: 'Species', emoji: '🦋' },
  'species+species': { name: 'Ecosystem', emoji: '🌍' },
  'ecosystem+technology': { name: 'Civilization', emoji: '🏛️' },
  
  // Physics + Chemistry
  'ammonia+pressure': { name: 'Fertilizer', emoji: '🌾' },
  'fertilizer+life': { name: 'Agriculture', emoji: '🚜' },
  'agriculture+civilization': { name: 'Society', emoji: '👥' },
  'society+intelligence': { name: 'Science', emoji: '🔬' },
  'science+innovation': { name: 'Discovery', emoji: '🎉' },
};

const STORAGE_KEY = 'infinite-mode-discoveries';

const InfiniteMode = () => {
  const [discoveries, setDiscoveries] = useState<DiscoveredItem[]>([]);
  const [canvasItems, setCanvasItems] = useState<DraggableItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [draggedItem, setDraggedItem] = useState<DiscoveredItem | null>(null);
  const [dragPosition, setDragPosition] = useState({ x: 0, y: 0 });
  const [showNewDiscovery, setShowNewDiscovery] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Initialize with base elements
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setDiscoveries(JSON.parse(saved));
    } else {
      const baseItems: DiscoveredItem[] = [
        // Chemistry elements
        ...elements.slice(0, 20).map(el => ({
          id: el.symbol.toLowerCase(),
          name: el.name,
          emoji: getElementEmoji(el.symbol),
          type: 'element' as const
        })),
        // Physics components
        { id: 'light', name: 'Light', emoji: '💡', type: 'physics' as const },
        { id: 'heat', name: 'Heat', emoji: '🔥', type: 'physics' as const },
        { id: 'electricity', name: 'Electricity', emoji: '⚡', type: 'physics' as const },
        { id: 'magnetism', name: 'Magnetism', emoji: '🧲', type: 'physics' as const },
        { id: 'gravity', name: 'Gravity', emoji: '🌍', type: 'physics' as const },
        { id: 'force', name: 'Force', emoji: '💪', type: 'physics' as const },
        { id: 'mass', name: 'Mass', emoji: '⚖️', type: 'physics' as const },
        { id: 'velocity', name: 'Velocity', emoji: '🏎️', type: 'physics' as const },
        { id: 'pressure', name: 'Pressure', emoji: '🎈', type: 'physics' as const },
        { id: 'time', name: 'Time', emoji: '⏰', type: 'physics' as const },
        { id: 'lens', name: 'Lens', emoji: '🔍', type: 'physics' as const },
        { id: 'wheel', name: 'Wheel', emoji: '⚙️', type: 'physics' as const },
        { id: 'radiation', name: 'Radiation', emoji: '☢️', type: 'physics' as const },
        // Biology components
        { id: 'cell', name: 'Cell', emoji: '🔬', type: 'biology' as const },
        { id: 'dna', name: 'DNA', emoji: '🧬', type: 'biology' as const },
        { id: 'rna', name: 'RNA', emoji: '🧬', type: 'biology' as const },
        { id: 'mitochondria', name: 'Mitochondria', emoji: '🔋', type: 'biology' as const },
        { id: 'chloroplast', name: 'Chloroplast', emoji: '🌿', type: 'biology' as const },
        { id: 'neuron', name: 'Neuron', emoji: '🧠', type: 'biology' as const },
        { id: 'enzyme', name: 'Enzyme', emoji: '🔓', type: 'biology' as const },
        { id: 'substrate', name: 'Substrate', emoji: '🔑', type: 'biology' as const },
        { id: 'muscle', name: 'Muscle', emoji: '💪', type: 'biology' as const },
      ];
      setDiscoveries(baseItems);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(baseItems));
    }
  }, []);

  const getElementEmoji = (symbol: string): string => {
    const emojiMap: Record<string, string> = {
      'H': '💨', 'He': '🎈', 'Li': '🔋', 'Be': '💎', 'B': '⚫',
      'C': '⬛', 'N': '💨', 'O': '💨', 'F': '💚', 'Ne': '💡',
      'Na': '🧂', 'Mg': '✨', 'Al': '🥈', 'Si': '💻', 'P': '💥',
      'S': '💛', 'Cl': '💚', 'Ar': '💜', 'K': '🍌', 'Ca': '🦴'
    };
    return emojiMap[symbol] || '⚗️';
  };

  const handleDragStart = (item: DiscoveredItem, e: React.MouseEvent | React.TouchEvent) => {
    setDraggedItem(item);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    setDragPosition({ x: clientX, y: clientY });
  };

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!draggedItem) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    setDragPosition({ x: clientX, y: clientY });
  };

  const handleDragEnd = (e: React.MouseEvent | React.TouchEvent) => {
    if (!draggedItem || !canvasRef.current) {
      setDraggedItem(null);
      return;
    }

    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = 'changedTouches' in e ? e.changedTouches[0].clientX : e.clientX;
    const clientY = 'changedTouches' in e ? e.changedTouches[0].clientY : e.clientY;

    if (clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom) {
      const x = clientX - rect.left - 40;
      const y = clientY - rect.top - 20;

      // Check for collision with existing items
      const collidingItem = canvasItems.find(item => {
        const dx = Math.abs(item.x - x);
        const dy = Math.abs(item.y - y);
        return dx < 80 && dy < 40;
      });

      if (collidingItem) {
        // Try to combine
        const result = tryCombine(draggedItem, collidingItem.item);
        if (result) {
          // Remove the colliding item
          setCanvasItems(prev => prev.filter(i => i.id !== collidingItem.id));
          // Add the new discovery
          const newCanvasItem: DraggableItem = {
            item: result,
            x: collidingItem.x,
            y: collidingItem.y,
            id: Date.now().toString()
          };
          setCanvasItems(prev => [...prev, newCanvasItem]);

          // Check if this is a new discovery
          if (!discoveries.find(d => d.id === result.id)) {
            const newDiscovery = { ...result, isNew: true };
            setDiscoveries(prev => {
              const updated = [...prev, newDiscovery];
              localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
              return updated;
            });
            setShowNewDiscovery(result.name);
            setTimeout(() => setShowNewDiscovery(null), 2000);
          }
        } else {
          // No valid combination, just add the item
          const newItem: DraggableItem = {
            item: draggedItem,
            x,
            y,
            id: Date.now().toString()
          };
          setCanvasItems(prev => [...prev, newItem]);
        }
      } else {
        // No collision, add item to canvas
        const newItem: DraggableItem = {
          item: draggedItem,
          x,
          y,
          id: Date.now().toString()
        };
        setCanvasItems(prev => [...prev, newItem]);
      }
    }

    setDraggedItem(null);
  };

  const tryCombine = (item1: DiscoveredItem, item2: DiscoveredItem): DiscoveredItem | null => {
    const key1 = `${item1.id}+${item2.id}`;
    const key2 = `${item2.id}+${item1.id}`;

    const result = scientificCombinations[key1] || scientificCombinations[key2];
    if (result) {
      return {
        id: result.name.toLowerCase().replace(/\s+/g, '-'),
        name: result.name,
        emoji: result.emoji,
        type: 'discovery'
      };
    }
    return null;
  };

  const handleCanvasItemDrag = (itemId: string, e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    const item = canvasItems.find(i => i.id === itemId);
    if (!item) return;

    setCanvasItems(prev => prev.filter(i => i.id !== itemId));
    handleDragStart(item.item, e);
  };

  const removeCanvasItem = (itemId: string) => {
    setCanvasItems(prev => prev.filter(i => i.id !== itemId));
  };

  const clearCanvas = () => {
    setCanvasItems([]);
  };

  const resetDiscoveries = () => {
    localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
  };

  const filteredDiscoveries = discoveries.filter(d =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const discoveryCount = discoveries.filter(d => d.type === 'discovery').length;

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex"
      onMouseMove={handleDragMove}
      onMouseUp={handleDragEnd}
      onTouchMove={handleDragMove}
      onTouchEnd={handleDragEnd}
    >
      {/* Sidebar */}
      <div className="w-80 border-r bg-card flex flex-col h-screen">
        <div className="p-4 border-b">
          <div className="flex items-center gap-2 mb-4">
            <Link to="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
          </div>
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Infinite Mode
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Drag elements to combine them
          </p>
          <div className="flex items-center gap-2 mt-2">
            <Zap className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium">{discoveryCount} discoveries</span>
          </div>
        </div>

        <div className="p-4 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search elements..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="flex flex-wrap gap-2">
            {filteredDiscoveries.map((item) => (
              <div
                key={item.id}
                className={cn(
                  "px-3 py-2 bg-muted rounded-lg cursor-grab select-none flex items-center gap-2 hover:bg-muted/80 transition-colors text-sm",
                  item.type === 'discovery' && "bg-primary/10 border border-primary/20",
                  item.isNew && "ring-2 ring-primary animate-pulse"
                )}
                onMouseDown={(e) => handleDragStart(item, e)}
                onTouchStart={(e) => handleDragStart(item, e)}
              >
                <span>{item.emoji}</span>
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 border-t space-y-2">
          <Button variant="outline" size="sm" onClick={clearCanvas} className="w-full">
            Clear Canvas
          </Button>
          <Button variant="ghost" size="sm" onClick={resetDiscoveries} className="w-full text-destructive">
            Reset All Discoveries
          </Button>
        </div>
      </div>

      {/* Canvas */}
      <div 
        ref={canvasRef}
        className="flex-1 relative overflow-hidden"
        style={{ 
          background: 'radial-gradient(circle at center, hsl(var(--muted)) 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}
      >
        {canvasItems.map((item) => (
          <div
            key={item.id}
            className="absolute px-3 py-2 bg-card border rounded-lg shadow-lg cursor-grab select-none flex items-center gap-2 hover:shadow-xl transition-shadow group"
            style={{ left: item.x, top: item.y }}
            onMouseDown={(e) => handleCanvasItemDrag(item.id, e)}
            onTouchStart={(e) => handleCanvasItemDrag(item.id, e)}
          >
            <span>{item.item.emoji}</span>
            <span className="text-sm">{item.item.name}</span>
            <button
              className="opacity-0 group-hover:opacity-100 transition-opacity ml-1"
              onClick={(e) => {
                e.stopPropagation();
                removeCanvasItem(item.id);
              }}
            >
              <X className="w-3 h-3 text-muted-foreground hover:text-destructive" />
            </button>
          </div>
        ))}

        {canvasItems.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center text-muted-foreground">
              <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg">Drag elements here to start combining!</p>
              <p className="text-sm mt-2">Drop two elements close together to create something new</p>
            </div>
          </div>
        )}
      </div>

      {/* Dragged item preview */}
      {draggedItem && (
        <div
          className="fixed pointer-events-none z-50 px-3 py-2 bg-card border rounded-lg shadow-xl flex items-center gap-2"
          style={{
            left: dragPosition.x - 40,
            top: dragPosition.y - 20,
            transform: 'scale(1.1)'
          }}
        >
          <span>{draggedItem.emoji}</span>
          <span className="text-sm">{draggedItem.name}</span>
        </div>
      )}

      {/* New discovery notification */}
      {showNewDiscovery && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none">
          <div className="bg-primary text-primary-foreground px-6 py-4 rounded-xl shadow-2xl animate-bounce">
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6" />
              <div>
                <p className="text-sm opacity-80">New Discovery!</p>
                <p className="text-xl font-bold">{showNewDiscovery}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InfiniteMode;
