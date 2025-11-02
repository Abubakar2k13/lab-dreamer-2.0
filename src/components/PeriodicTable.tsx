import { useState } from 'react';
import { Element } from '@/types/element';
import { elements, searchElements } from '@/lib/elements';
import { Input } from './ui/input';
import { Search } from 'lucide-react';
import { ElementDetail } from './ElementDetail';
import { cn } from '@/lib/utils';

interface PeriodicTableProps {
  onSelectElement?: (element: Element) => void;
  selectedElements?: Element[];
}

export const PeriodicTable = ({ onSelectElement, selectedElements = [] }: PeriodicTableProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedElement, setSelectedElement] = useState<Element | null>(null);
  const [hoveredElement, setHoveredElement] = useState<Element | null>(null);

  const displayedElements = searchQuery ? searchElements(searchQuery) : elements;

  const handleElementClick = (element: Element) => {
    setSelectedElement(element);
  };

  const handleAddToExperiment = (element: Element) => {
    onSelectElement?.(element);
    setSelectedElement(null);
  };

  const isSelected = (element: Element) =>
    selectedElements.some((el) => el.symbol === element.symbol);

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search elements by name, symbol, or atomic number..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {hoveredElement && (
        <div className="bg-card p-3 rounded-lg border text-sm">
          <div className="font-semibold">
            {hoveredElement.name} ({hoveredElement.symbol})
          </div>
          <div className="text-muted-foreground">{hoveredElement.description}</div>
        </div>
      )}

      {searchQuery ? (
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2">
          {displayedElements.map((element) => (
            <button
              key={element.symbol}
              onClick={() => handleElementClick(element)}
              onMouseEnter={() => setHoveredElement(element)}
              onMouseLeave={() => setHoveredElement(null)}
              className={cn(
                'aspect-square p-2 rounded-lg border-2 transition-all hover:scale-105 hover:shadow-lg',
                'flex flex-col items-center justify-center text-center',
                isSelected(element) && 'ring-2 ring-primary ring-offset-2'
              )}
              style={{
                backgroundColor: element.color + '20',
                borderColor: element.color,
              }}
            >
              <div className="text-xs text-muted-foreground">{element.number}</div>
              <div className="text-lg font-bold">{element.symbol}</div>
              <div className="text-[10px] truncate w-full">{element.name}</div>
            </button>
          ))}
        </div>
      ) : (
        <div className="relative w-full overflow-x-auto">
          <div className="grid gap-1 min-w-[800px]" style={{ gridTemplateColumns: 'repeat(18, minmax(0, 1fr))' }}>
            {/* Period 1 */}
            {elements.slice(0, 1).map((element) => (
              <ElementCell
                key={element.symbol}
                element={element}
                onClick={handleElementClick}
                onMouseEnter={setHoveredElement}
                onMouseLeave={() => setHoveredElement(null)}
                isSelected={isSelected(element)}
              />
            ))}
            <div className="col-span-16" />
            {elements.slice(1, 2).map((element) => (
              <ElementCell
                key={element.symbol}
                element={element}
                onClick={handleElementClick}
                onMouseEnter={setHoveredElement}
                onMouseLeave={() => setHoveredElement(null)}
                isSelected={isSelected(element)}
              />
            ))}

            {/* Period 2 */}
            {elements.slice(2, 4).map((element) => (
              <ElementCell
                key={element.symbol}
                element={element}
                onClick={handleElementClick}
                onMouseEnter={setHoveredElement}
                onMouseLeave={() => setHoveredElement(null)}
                isSelected={isSelected(element)}
              />
            ))}
            <div className="col-span-10" />
            {elements.slice(4, 10).map((element) => (
              <ElementCell
                key={element.symbol}
                element={element}
                onClick={handleElementClick}
                onMouseEnter={setHoveredElement}
                onMouseLeave={() => setHoveredElement(null)}
                isSelected={isSelected(element)}
              />
            ))}

            {/* Period 3 */}
            {elements.slice(10, 12).map((element) => (
              <ElementCell
                key={element.symbol}
                element={element}
                onClick={handleElementClick}
                onMouseEnter={setHoveredElement}
                onMouseLeave={() => setHoveredElement(null)}
                isSelected={isSelected(element)}
              />
            ))}
            <div className="col-span-10" />
            {elements.slice(12, 18).map((element) => (
              <ElementCell
                key={element.symbol}
                element={element}
                onClick={handleElementClick}
                onMouseEnter={setHoveredElement}
                onMouseLeave={() => setHoveredElement(null)}
                isSelected={isSelected(element)}
              />
            ))}

            {/* Periods 4-7 - simplified for key elements */}
            {elements.slice(18, 36).map((element) => (
              <ElementCell
                key={element.symbol}
                element={element}
                onClick={handleElementClick}
                onMouseEnter={setHoveredElement}
                onMouseLeave={() => setHoveredElement(null)}
                isSelected={isSelected(element)}
              />
            ))}
          </div>
        </div>
      )}

      {selectedElement && (
        <ElementDetail
          element={selectedElement}
          onClose={() => setSelectedElement(null)}
          onAddToExperiment={onSelectElement ? handleAddToExperiment : undefined}
        />
      )}
    </div>
  );
};

interface ElementCellProps {
  element: Element;
  onClick: (element: Element) => void;
  onMouseEnter: (element: Element) => void;
  onMouseLeave: () => void;
  isSelected: boolean;
}

const ElementCell = ({ element, onClick, onMouseEnter, onMouseLeave, isSelected }: ElementCellProps) => (
  <button
    onClick={() => onClick(element)}
    onMouseEnter={() => onMouseEnter(element)}
    onMouseLeave={onMouseLeave}
    className={cn(
      'aspect-square p-1 rounded border-2 transition-all hover:scale-105 hover:shadow-lg',
      'flex flex-col items-center justify-center text-center',
      isSelected && 'ring-2 ring-primary ring-offset-2'
    )}
    style={{
      backgroundColor: element.color + '20',
      borderColor: element.color,
    }}
  >
    <div className="text-[8px] text-muted-foreground">{element.number}</div>
    <div className="text-sm font-bold">{element.symbol}</div>
    <div className="text-[6px] truncate w-full">{element.name}</div>
  </button>
);
