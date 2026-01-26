import { useState, useEffect, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { ArrowLeft, Search, Sparkles, X, Zap, Menu, Trash2, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { elements } from '@/lib/elements';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { InfiniteModeTutorial } from '@/components/InfiniteModeTutorial';
import { AchievementsPanel, AchievementNotification } from '@/components/AchievementsPanel';
import { InfiniteModeSettings } from '@/components/InfiniteModeSettings';
import { HintSystem } from '@/components/HintSystem';
import { Leaderboard } from '@/components/Leaderboard';
import { DiscoveryEncyclopedia } from '@/components/DiscoveryEncyclopedia';
import { MultiplayerMode } from '@/components/MultiplayerMode';
import { SpectatorMode } from '@/components/SpectatorMode';
import { DailyChallenges } from '@/components/DailyChallenges';
import { playSoundIfEnabled, triggerHapticIfEnabled } from '@/lib/soundEffects';
import { 
  checkAchievements, 
  getGameStats, 
  saveGameStats, 
  GameStats,
  Achievement 
} from '@/lib/achievements';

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

// MASSIVELY EXPANDED Scientific combinations with deep discovery chains
const scientificCombinations: Record<string, { name: string; emoji: string }> = {
  // ==================== LEVEL 1: Basic Element Combinations ====================
  'hydrogen+oxygen': { name: 'Water', emoji: '💧' },
  'sodium+chlorine': { name: 'Salt', emoji: '🧂' },
  'carbon+oxygen': { name: 'Carbon Dioxide', emoji: '💨' },
  'hydrogen+nitrogen': { name: 'Ammonia', emoji: '🧪' },
  'iron+oxygen': { name: 'Rust', emoji: '🦀' },
  'carbon+hydrogen': { name: 'Methane', emoji: '⛽' },
  'sulfur+oxygen': { name: 'Sulfur Dioxide', emoji: '🌋' },
  'calcium+carbon': { name: 'Calcium Carbide', emoji: 'ite' },
  'nitrogen+oxygen': { name: 'Nitric Oxide', emoji: '💨' },
  'silicon+oxygen': { name: 'Silicon Dioxide', emoji: '🔲' },
  'aluminum+oxygen': { name: 'Aluminum Oxide', emoji: '💎' },
  'magnesium+oxygen': { name: 'Magnesium Oxide', emoji: '✨' },
  'copper+sulfur': { name: 'Copper Sulfide', emoji: '⚫' },
  'zinc+oxygen': { name: 'Zinc Oxide', emoji: '⚪' },
  'phosphorus+oxygen': { name: 'Phosphorus Pentoxide', emoji: '💥' },
  
  // ==================== LEVEL 2: Compound Combinations ====================
  'water+salt': { name: 'Seawater', emoji: '🌊' },
  'water+carbon dioxide': { name: 'Soda', emoji: '🥤' },
  'water+ammonia': { name: 'Cleaning Solution', emoji: '🧴' },
  'methane+oxygen': { name: 'Combustion', emoji: '🔥' },
  'ammonia+water': { name: 'Ammonium Hydroxide', emoji: '🧪' },
  'salt+water': { name: 'Brine', emoji: '🌊🧂' },
  'carbon dioxide+water': { name: 'Carbonic Acid', emoji: '🫧' },
  'sulfur dioxide+water': { name: 'Sulfuric Acid', emoji: '⚠️' },
  'nitric oxide+oxygen': { name: 'Nitrogen Dioxide', emoji: '🟤' },
  'silicon dioxide+heat': { name: 'Glass', emoji: '🪟' },
  
  // ==================== LEVEL 3: Materials ====================
  'glass+metal': { name: 'Mirror', emoji: '🪞' },
  'seawater+heat': { name: 'Salt Crystal', emoji: '💎🧂' },
  'aluminum oxide+heat': { name: 'Sapphire', emoji: '💙' },
  'carbon+pressure': { name: 'Diamond', emoji: '💎' },
  'silicon dioxide+metal': { name: 'Semiconductor', emoji: '💻' },
  'iron+carbon': { name: 'Steel', emoji: '⚔️' },
  'copper+tin': { name: 'Bronze', emoji: '🥉' },
  'copper+zinc': { name: 'Brass', emoji: '🔔' },
  'iron+chromium': { name: 'Stainless Steel', emoji: '🔩' },
  'sand+cement': { name: 'Concrete', emoji: '🧱' },
  
  // ==================== LEVEL 4: Products ====================
  'semiconductor+electricity': { name: 'Computer Chip', emoji: '🔲💡' },
  'steel+heat': { name: 'Forged Metal', emoji: '🔨' },
  'glass+light': { name: 'Fiber Optic', emoji: '🌐' },
  'concrete+steel': { name: 'Building', emoji: '🏢' },
  'diamond+tool': { name: 'Drill Bit', emoji: '🔧' },
  'mirror+light': { name: 'Laser', emoji: '🔴' },
  'brass+air': { name: 'Music', emoji: '🎺' },
  'bronze+art': { name: 'Sculpture', emoji: '🗿' },
  
  // ==================== LEVEL 5: Advanced Technology ====================
  'computer chip+electricity': { name: 'Computer', emoji: '🖥️' },
  'computer+computer': { name: 'Network', emoji: '🌐' },
  'network+network': { name: 'Internet', emoji: '🌍' },
  'laser+fiber optic': { name: 'High Speed Internet', emoji: '⚡🌐' },
  'computer+intelligence': { name: 'AI', emoji: '🤖' },
  'ai+robot': { name: 'Android', emoji: '🤖✨' },
  
  // ==================== Physics combinations ====================
  'electricity+magnetism': { name: 'Electromagnetic Field', emoji: '📡' },
  'light+lens': { name: 'Focus', emoji: '🔍' },
  'force+mass': { name: 'Acceleration', emoji: '🚀' },
  'heat+water': { name: 'Steam', emoji: '♨️' },
  'gravity+mass': { name: 'Weight', emoji: '⚖️' },
  'velocity+time': { name: 'Distance', emoji: '📏' },
  'pressure+volume': { name: 'Gas Law', emoji: '🎈' },
  'electricity+resistance': { name: 'Heat', emoji: '🌡️' },
  'light+prism': { name: 'Rainbow', emoji: '🌈' },
  'sound+frequency': { name: 'Pitch', emoji: '🎵' },
  'wave+wave': { name: 'Interference', emoji: '〰️' },
  'mass+velocity': { name: 'Momentum', emoji: '💨' },
  'energy+time': { name: 'Power', emoji: '⚡' },
  
  // ==================== Biology combinations ====================
  'cell+mitochondria': { name: 'Energy', emoji: '⚡' },
  'dna+rna': { name: 'Protein Synthesis', emoji: '🔬' },
  'chloroplast+light': { name: 'Glucose', emoji: '🍬' },
  'neuron+electricity': { name: 'Thought', emoji: '💭' },
  'enzyme+substrate': { name: 'Product', emoji: '📦' },
  'cell+cell': { name: 'Tissue', emoji: '🧬' },
  'tissue+tissue': { name: 'Organ', emoji: '❤️' },
  'organ+organ': { name: 'System', emoji: '🫀' },
  'system+system': { name: 'Organism', emoji: '🧍' },
  'organism+organism': { name: 'Population', emoji: '👥' },
  'population+environment': { name: 'Ecosystem', emoji: '🌍' },
  
  // ==================== Cross-discipline discoveries ====================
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
  'technology+intelligence': { name: 'Artificial Intelligence', emoji: '🤖✨' },
  
  // ==================== Atomic Level ====================
  'proton+electron': { name: 'Hydrogen Atom', emoji: '⚛️' },
  'proton+neutron': { name: 'Deuterium', emoji: '🔵' },
  'neutron+neutron': { name: 'Neutron Star Matter', emoji: '⭐' },
  'electron+electron': { name: 'Electron Pair', emoji: '⚡⚡' },
  'atom+atom': { name: 'Molecule', emoji: '🔗' },
  'molecule+molecule': { name: 'Compound', emoji: '🧪' },
  'hydrogen atom+hydrogen atom': { name: 'H2 Molecule', emoji: '💨' },
  
  // ==================== Cosmic Scale ====================
  'salt crystal+light': { name: 'Prism', emoji: '🌈' },
  'focus+light': { name: 'Beam', emoji: '🔦' },
  'laser+energy': { name: 'Plasma', emoji: '✨' },
  'plasma+magnetism': { name: 'Fusion', emoji: '☀️' },
  'fusion+hydrogen': { name: 'Star', emoji: '⭐' },
  'star+gravity': { name: 'Black Hole', emoji: '🕳️' },
  'black hole+star': { name: 'Galaxy', emoji: '🌌' },
  'galaxy+galaxy': { name: 'Universe', emoji: '🌌✨' },
  'star+star': { name: 'Binary Star', emoji: '⭐⭐' },
  'star+planet': { name: 'Solar System', emoji: '☀️🪐' },
  
  // ==================== Earth Science ====================
  'water+rock': { name: 'Erosion', emoji: '🏔️' },
  'erosion+time': { name: 'Canyon', emoji: '🏜️' },
  'heat+rock': { name: 'Magma', emoji: '🌋' },
  'magma+surface': { name: 'Lava', emoji: '🔥🌋' },
  'lava+water': { name: 'Obsidian', emoji: '⬛' },
  'pressure+rock': { name: 'Metamorphic Rock', emoji: '🪨' },
  'sediment+pressure': { name: 'Sedimentary Rock', emoji: '📚🪨' },
  'magma+slow cooling': { name: 'Granite', emoji: '🪨✨' },
  
  // ==================== Space Exploration ====================
  'soda+acceleration': { name: 'Explosion', emoji: '💥' },
  'explosion+vehicle': { name: 'Rocket', emoji: '🚀' },
  'rocket+star': { name: 'Space Travel', emoji: '🛸' },
  'space travel+ai': { name: 'Space Colony', emoji: '🏘️🌌' },
  'rocket+satellite': { name: 'Space Station', emoji: '🛰️' },
  'space station+life': { name: 'Space Life', emoji: '👨‍🚀' },
  
  // ==================== Energy Chain ====================
  'sun+earth': { name: 'Solar Energy', emoji: '☀️⚡' },
  'wind+turbine': { name: 'Wind Energy', emoji: '🌬️⚡' },
  'water+turbine': { name: 'Hydroelectric', emoji: '💧⚡' },
  'uranium+fission': { name: 'Nuclear Energy', emoji: '☢️⚡' },
  'solar energy+battery': { name: 'Stored Energy', emoji: '🔋' },
  
  // ==================== Medicine & Health ====================
  'bacteria+penicillin': { name: 'Antibiotic Effect', emoji: '💊✅' },
  'virus+vaccine': { name: 'Immunity', emoji: '🛡️' },
  'immunity+population': { name: 'Herd Immunity', emoji: '👥🛡️' },
  'dna+crispr': { name: 'Gene Edit', emoji: '✂️🧬' },
  'gene edit+disease': { name: 'Cure', emoji: '💚' },
  'cell+stem': { name: 'Stem Cell', emoji: '🌱' },
  'stem cell+organ': { name: 'Regeneration', emoji: '♻️' },
  
  // ==================== Environmental Science ====================
  'carbon dioxide+atmosphere': { name: 'Greenhouse Effect', emoji: '🏠☀️' },
  'greenhouse effect+time': { name: 'Climate Change', emoji: '🌡️🌍' },
  'ecosystem+pollution': { name: 'Environmental Damage', emoji: '💀🌍' },
  'solar energy+ecosystem': { name: 'Sustainability', emoji: '♻️🌍' },
  'life+mutation': { name: 'Evolution', emoji: '🦎' },
  'evolution+time': { name: 'Species', emoji: '🦋' },
  'species+species': { name: 'Biodiversity', emoji: '🌺🦜' },
  'ecosystem+technology': { name: 'Civilization', emoji: '🏛️' },
  
  // ==================== Chemistry Lab ====================
  'acid+base': { name: 'Neutralization', emoji: '⚖️' },
  'neutralization+indicator': { name: 'pH Test', emoji: '🧪📊' },
  'metal+acid': { name: 'Hydrogen Gas', emoji: '💨🫧' },
  'oxidizer+fuel': { name: 'Combustion Reaction', emoji: '🔥' },
  'catalyst+reaction': { name: 'Fast Reaction', emoji: '⚡🧪' },
  
  // ==================== Agriculture ====================
  'ammonia+pressure': { name: 'Fertilizer', emoji: '🌾' },
  'fertilizer+life': { name: 'Agriculture', emoji: '🚜' },
  'agriculture+civilization': { name: 'Society', emoji: '👥' },
  'society+intelligence': { name: 'Science', emoji: '🔬' },
  'science+innovation': { name: 'Discovery', emoji: '🎉' },
  'water+soil': { name: 'Mud', emoji: '🟤' },
  'mud+heat': { name: 'Brick', emoji: '🧱' },
  'seed+water': { name: 'Sprout', emoji: '🌱' },
  'sprout+sun': { name: 'Plant', emoji: '🌿' },
  'plant+time': { name: 'Tree', emoji: '🌳' },
  
  // ==================== Weather ====================
  'water+heat': { name: 'Evaporation', emoji: '💨☁️' },
  'evaporation+cold': { name: 'Cloud', emoji: '☁️' },
  'cloud+cloud': { name: 'Storm Cloud', emoji: '🌩️' },
  'storm cloud+electricity': { name: 'Lightning', emoji: '⚡' },
  'cloud+cold': { name: 'Snow', emoji: '❄️' },
  'cloud+gravity': { name: 'Rain', emoji: '🌧️' },
  'rain+sun': { name: 'Rainbow', emoji: '🌈' },
  'cold+water': { name: 'Ice', emoji: '🧊' },
  'ice+pressure': { name: 'Glacier', emoji: '🏔️' },
  
  // ==================== Quantum Level ====================
  'electron+photon': { name: 'Photoelectric Effect', emoji: '⚡💡' },
  'photon+atom': { name: 'Absorption', emoji: '⬇️' },
  'atom+energy': { name: 'Excitation', emoji: '✨' },
  'excitation+decay': { name: 'Emission', emoji: '💫' },
  'quantum+computing': { name: 'Quantum Computer', emoji: '🔮💻' },
  
  // ==================== More Fun Discoveries ====================
  'fire+water': { name: 'Steam', emoji: '♨️' },
  'earth+fire': { name: 'Lava', emoji: '🌋' },
  'air+fire': { name: 'Smoke', emoji: '💨' },
  'earth+water': { name: 'Mud', emoji: '🟫' },
  'coffee+energy': { name: 'Productivity', emoji: '☕💪' },
  'idea+work': { name: 'Invention', emoji: '💡🔧' },
  'invention+market': { name: 'Product', emoji: '📦' },
  'product+success': { name: 'Company', emoji: '🏢' },
};

const STORAGE_KEY = 'infinite-mode-discoveries';

// Helper function for element emojis - defined outside component
const getElementEmoji = (symbol: string): string => {
  const emojiMap: Record<string, string> = {
    'H': '💨', 'He': '🎈', 'Li': '🔋', 'Be': '💎', 'B': '⚫',
    'C': '⬛', 'N': '💨', 'O': '💨', 'F': '💚', 'Ne': '💡',
    'Na': '🧂', 'Mg': '✨', 'Al': '🥈', 'Si': '💻', 'P': '💥',
    'S': '💛', 'Cl': '💚', 'Ar': '💜', 'K': '🍌', 'Ca': '🦴'
  };
  return emojiMap[symbol] || '⚗️';
};

const InfiniteMode = () => {
  const isMobile = useIsMobile();
  const [discoveries, setDiscoveries] = useState<DiscoveredItem[]>([]);
  const [canvasItems, setCanvasItems] = useState<DraggableItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [draggedItem, setDraggedItem] = useState<DiscoveredItem | null>(null);
  const [dragPosition, setDragPosition] = useState({ x: 0, y: 0 });
  const [showNewDiscovery, setShowNewDiscovery] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showTutorial, setShowTutorial] = useState(true);
  const [newAchievement, setNewAchievement] = useState<Achievement | null>(null);
  const [gameStats, setGameStats] = useState<GameStats>(getGameStats);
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
        { id: 'wave', name: 'Wave', emoji: '〰️', type: 'physics' as const },
        { id: 'sound', name: 'Sound', emoji: '🔊', type: 'physics' as const },
        { id: 'frequency', name: 'Frequency', emoji: '📶', type: 'physics' as const },
        { id: 'prism', name: 'Prism', emoji: '🔺', type: 'physics' as const },
        { id: 'resistance', name: 'Resistance', emoji: '🔌', type: 'physics' as const },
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
        { id: 'bacteria', name: 'Bacteria', emoji: '🦠', type: 'biology' as const },
        { id: 'virus', name: 'Virus', emoji: '🦠', type: 'biology' as const },
        { id: 'stem', name: 'Stem Cell', emoji: '🌱', type: 'biology' as const },
        // Additional base items
        { id: 'proton', name: 'Proton', emoji: '➕', type: 'physics' as const },
        { id: 'neutron', name: 'Neutron', emoji: '⚪', type: 'physics' as const },
        { id: 'electron', name: 'Electron', emoji: '➖', type: 'physics' as const },
        { id: 'atom', name: 'Atom', emoji: '⚛️', type: 'physics' as const },
        { id: 'molecule', name: 'Molecule', emoji: '🔗', type: 'physics' as const },
        { id: 'metal', name: 'Metal', emoji: '🔩', type: 'element' as const },
        { id: 'rock', name: 'Rock', emoji: '🪨', type: 'element' as const },
        { id: 'sand', name: 'Sand', emoji: '🏖️', type: 'element' as const },
        { id: 'cement', name: 'Cement', emoji: '🧱', type: 'element' as const },
        { id: 'tool', name: 'Tool', emoji: '🔧', type: 'element' as const },
        { id: 'turbine', name: 'Turbine', emoji: '🌀', type: 'physics' as const },
        { id: 'satellite', name: 'Satellite', emoji: '🛰️', type: 'physics' as const },
        { id: 'earth', name: 'Earth', emoji: '🌍', type: 'element' as const },
        { id: 'sun', name: 'Sun', emoji: '☀️', type: 'physics' as const },
        { id: 'planet', name: 'Planet', emoji: '🪐', type: 'physics' as const },
        { id: 'air', name: 'Air', emoji: '💨', type: 'element' as const },
        { id: 'fire', name: 'Fire', emoji: '🔥', type: 'element' as const },
        { id: 'water', name: 'Water', emoji: '💧', type: 'element' as const },
        { id: 'soil', name: 'Soil', emoji: '🟤', type: 'element' as const },
        { id: 'seed', name: 'Seed', emoji: '🌰', type: 'biology' as const },
        { id: 'cold', name: 'Cold', emoji: '❄️', type: 'physics' as const },
        { id: 'vaccine', name: 'Vaccine', emoji: '💉', type: 'biology' as const },
        { id: 'penicillin', name: 'Penicillin', emoji: '💊', type: 'biology' as const },
        { id: 'crispr', name: 'CRISPR', emoji: '✂️', type: 'biology' as const },
        { id: 'acid', name: 'Acid', emoji: '🧪', type: 'element' as const },
        { id: 'base', name: 'Base', emoji: '🧴', type: 'element' as const },
        { id: 'catalyst', name: 'Catalyst', emoji: '⚡', type: 'element' as const },
        { id: 'oxidizer', name: 'Oxidizer', emoji: '🔥', type: 'element' as const },
        { id: 'fuel', name: 'Fuel', emoji: '⛽', type: 'element' as const },
        { id: 'fission', name: 'Fission', emoji: '💥', type: 'physics' as const },
        { id: 'uranium', name: 'Uranium', emoji: '☢️', type: 'element' as const },
        { id: 'battery', name: 'Battery', emoji: '🔋', type: 'physics' as const },
        { id: 'robot', name: 'Robot', emoji: '🤖', type: 'physics' as const },
        { id: 'computing', name: 'Computing', emoji: '💻', type: 'physics' as const },
        { id: 'quantum', name: 'Quantum', emoji: '🔮', type: 'physics' as const },
        { id: 'photon', name: 'Photon', emoji: '💡', type: 'physics' as const },
        { id: 'decay', name: 'Decay', emoji: '📉', type: 'physics' as const },
        { id: 'coffee', name: 'Coffee', emoji: '☕', type: 'element' as const },
        { id: 'idea', name: 'Idea', emoji: '💡', type: 'element' as const },
        { id: 'work', name: 'Work', emoji: '💼', type: 'element' as const },
        { id: 'market', name: 'Market', emoji: '📈', type: 'element' as const },
        { id: 'success', name: 'Success', emoji: '🏆', type: 'element' as const },
        { id: 'pollution', name: 'Pollution', emoji: '🏭', type: 'element' as const },
        { id: 'atmosphere', name: 'Atmosphere', emoji: '🌫️', type: 'element' as const },
        { id: 'environment', name: 'Environment', emoji: '🌳', type: 'element' as const },
        { id: 'surface', name: 'Surface', emoji: '🌐', type: 'element' as const },
        { id: 'sediment', name: 'Sediment', emoji: '🏜️', type: 'element' as const },
        { id: 'slow cooling', name: 'Slow Cooling', emoji: '❄️⏳', type: 'element' as const },
        { id: 'indicator', name: 'Indicator', emoji: '📊', type: 'element' as const },
        { id: 'reaction', name: 'Reaction', emoji: '⚗️', type: 'element' as const },
        { id: 'disease', name: 'Disease', emoji: '🤒', type: 'biology' as const },
        { id: 'art', name: 'Art', emoji: '🎨', type: 'element' as const },
        { id: 'wind', name: 'Wind', emoji: '🌬️', type: 'physics' as const },
        { id: 'life', name: 'Life', emoji: '🌱', type: 'biology' as const },
      ];
      setDiscoveries(baseItems);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(baseItems));
    }
  }, []);

  const handleDragStart = (item: DiscoveredItem, e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    setDraggedItem(item);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    setDragPosition({ x: clientX, y: clientY });
    if (isMobile) setSidebarOpen(false);
    
    playSoundIfEnabled('pickup');
    triggerHapticIfEnabled('light');
  };

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!draggedItem) return;
    e.preventDefault();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    setDragPosition({ x: clientX, y: clientY });
  };

  const handleNewDiscovery = useCallback((result: DiscoveredItem) => {
    // Update stats
    const newStats = {
      ...gameStats,
      totalDiscoveries: gameStats.totalDiscoveries + 1,
      specialDiscoveries: [...gameStats.specialDiscoveries, result.name.toLowerCase()]
    };
    setGameStats(newStats);
    saveGameStats(newStats);

    // Check for achievements
    const discoveryNames = discoveries.map(d => d.name.toLowerCase());
    discoveryNames.push(result.name.toLowerCase());
    const unlockedAchievements = checkAchievements(newStats, discoveryNames);
    
    if (unlockedAchievements.length > 0) {
      // Show first unlocked achievement
      setTimeout(() => {
        setNewAchievement(unlockedAchievements[0]);
        playSoundIfEnabled('achievement');
        triggerHapticIfEnabled('success');
      }, 2500);
    }
  }, [discoveries, gameStats]);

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
          playSoundIfEnabled('combine');
          triggerHapticIfEnabled('medium');
          
          // Update combination stats
          const newStats = { ...gameStats, totalCombinations: gameStats.totalCombinations + 1 };
          setGameStats(newStats);
          saveGameStats(newStats);
          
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
            playSoundIfEnabled('discovery');
            triggerHapticIfEnabled('success');
            handleNewDiscovery(result);
            setTimeout(() => setShowNewDiscovery(null), 2000);
          }
        } else {
          // No valid combination
          playSoundIfEnabled('error');
          triggerHapticIfEnabled('error');
          
          // Just add the item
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
        playSoundIfEnabled('drop');
        triggerHapticIfEnabled('light');
        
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
    const key3 = `${item1.name.toLowerCase()}+${item2.name.toLowerCase()}`;
    const key4 = `${item2.name.toLowerCase()}+${item1.name.toLowerCase()}`;

    const result = scientificCombinations[key1] || scientificCombinations[key2] || 
                   scientificCombinations[key3] || scientificCombinations[key4];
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
    localStorage.removeItem('infinite-mode-stats');
    localStorage.removeItem('infinite-mode-achievements');
    window.location.reload();
  };

  const filteredDiscoveries = discoveries.filter(d =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const discoveryCount = discoveries.filter(d => d.type === 'discovery').length;

  // Get rarest discovery (last discovery made)
  const rarestDiscovery = discoveries.filter(d => d.type === 'discovery').slice(-1)[0]?.name;

  const SidebarContent = () => (
    <>
      <div className="p-4 border-b">
        <div className="flex items-center gap-2 mb-4">
          <Link to="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <div className="flex-1" />
          <AchievementsPanel />
          <InfiniteModeSettings onShowTutorial={() => setShowTutorial(true)} />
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
        <div className="flex flex-wrap gap-2 mt-3">
          <DailyChallenges discoveries={discoveries} />
          <HintSystem discoveries={discoveries} combinations={scientificCombinations} />
          <Leaderboard 
            currentDiscoveryCount={discoveryCount} 
            totalCombinations={gameStats.totalCombinations}
            rarestDiscovery={rarestDiscovery}
          />
          <DiscoveryEncyclopedia discoveries={discoveries} combinations={scientificCombinations} />
          <MultiplayerMode onStartGame={() => {}} currentScore={discoveryCount} />
          <SpectatorMode />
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
                "px-3 py-2 bg-muted rounded-lg cursor-grab select-none flex items-center gap-2 hover:bg-muted/80 transition-colors text-sm touch-none",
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
          <Trash2 className="w-4 h-4 mr-2" />
          Clear Canvas
        </Button>
        <Button variant="ghost" size="sm" onClick={resetDiscoveries} className="w-full text-destructive">
          Reset All Discoveries
        </Button>
      </div>
    </>
  );

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex flex-col md:flex-row"
      onMouseMove={handleDragMove}
      onMouseUp={handleDragEnd}
      onTouchMove={handleDragMove}
      onTouchEnd={handleDragEnd}
    >
      {/* Tutorial */}
      {showTutorial && (
        <InfiniteModeTutorial onComplete={() => setShowTutorial(false)} />
      )}

      {/* Achievement notification */}
      {newAchievement && (
        <AchievementNotification
          achievement={newAchievement}
          onClose={() => setNewAchievement(null)}
        />
      )}

      {/* Mobile Header */}
      {isMobile && (
        <div className="flex items-center justify-between p-4 border-b bg-card">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="font-bold">Infinite Mode</span>
            <span className="text-sm text-muted-foreground">({discoveryCount} discoveries)</span>
          </div>
          <div className="flex items-center gap-2">
            <AchievementsPanel />
            <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 p-0 flex flex-col">
                <SidebarContent />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      {!isMobile && (
        <div className="w-80 border-r bg-card flex flex-col h-screen">
          <SidebarContent />
        </div>
      )}

      {/* Canvas */}
      <div 
        ref={canvasRef}
        className="flex-1 relative overflow-hidden min-h-[60vh] md:min-h-screen touch-none"
        style={{ 
          background: 'radial-gradient(circle at center, hsl(var(--muted)) 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}
      >
        {canvasItems.map((item) => (
          <div
            key={item.id}
            className="absolute px-3 py-2 bg-card border rounded-lg shadow-lg cursor-grab select-none flex items-center gap-2 hover:shadow-xl transition-shadow group touch-none"
            style={{ left: item.x, top: item.y }}
            onMouseDown={(e) => handleCanvasItemDrag(item.id, e)}
            onTouchStart={(e) => handleCanvasItemDrag(item.id, e)}
          >
            <span>{item.item.emoji}</span>
            <span className="text-sm">{item.item.name}</span>
            <button
              className="opacity-0 group-hover:opacity-100 md:transition-opacity ml-1"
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
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-4">
            <div className="text-center text-muted-foreground">
              <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg">Drag elements here to start combining!</p>
              <p className="text-sm mt-2">Drop two elements close together to create something new</p>
              {isMobile && (
                <Button 
                  variant="outline" 
                  className="mt-4 pointer-events-auto"
                  onClick={() => setSidebarOpen(true)}
                >
                  <Menu className="w-4 h-4 mr-2" />
                  Open Elements
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Floating button to reopen sidebar on mobile */}
        {isMobile && canvasItems.length > 0 && !sidebarOpen && (
          <Button
            variant="default"
            size="icon"
            className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full shadow-lg"
            onClick={() => setSidebarOpen(true)}
          >
            <Plus className="w-6 h-6" />
          </Button>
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
