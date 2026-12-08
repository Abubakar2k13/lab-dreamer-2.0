import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Atom,
  Beaker,
  Bookmark,
  BookOpen,
  ChevronRight,
  FlaskConical,
  Flame,
  GitCompare,
  Heart,
  Infinity as InfinityIcon,
  LayoutDashboard,
  Library,
  LogOut,
  Menu,
  Microscope,
  Moon,
  Play,
  Plus,
  Settings,
  Sun,
  ArrowUpRight,
  Activity,
  CircuitBoard,
  TestTube,
  Target,
  Waves,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { format } from 'date-fns';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CategoryCard } from '@/components/CategoryCard';
import { ExperimentCard } from '@/components/ExperimentCard';
import { ExperimentComparison } from '@/components/ExperimentComparison';
import { ExperimentDetail } from '@/components/ExperimentDetail';
import { ExperimentForm } from '@/components/ExperimentForm';
import { ExperimentSearch } from '@/components/ExperimentSearch';
import { GuestModeBanner } from '@/components/GuestModeBanner';
import { BrandMark } from '@/components/BrandMark';
import { TemplateLibrary } from '@/components/TemplateLibrary';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/components/ThemeProvider';
import { storage } from '@/lib/storage';
import { getTemplatesByCategory, type ExperimentTemplate } from '@/lib/experimentTemplates';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import type { Experiment, ExperimentCategory } from '@/types/experiment';

type View = 'home' | 'create' | 'library' | 'templates';
type LibraryFilter = 'all' | 'favorites' | 'bookmarked';

interface NavigationItem {
  label: string;
  icon: LucideIcon;
  active: boolean;
  to?: string;
  onSelect?: () => void;
}

interface QuickAction {
  label: string;
  description: string;
  icon: LucideIcon;
  to?: string;
  onSelect?: () => void;
}

const categoryMeta: Record<ExperimentCategory, {
  label: string;
  icon: LucideIcon;
  iconClass: string;
  surfaceClass: string;
  badgeClass: string;
}> = {
  biology: {
    label: 'Biology',
    icon: Microscope,
    iconClass: 'text-biology',
    surfaceClass: 'bg-biology/10',
    badgeClass: 'border-biology/30 bg-biology/10 text-biology',
  },
  chemistry: {
    label: 'Chemistry',
    icon: Beaker,
    iconClass: 'text-chemistry',
    surfaceClass: 'bg-chemistry/10',
    badgeClass: 'border-chemistry/30 bg-chemistry/10 text-chemistry',
  },
  physics: {
    label: 'Physics',
    icon: Atom,
    iconClass: 'text-physics',
    surfaceClass: 'bg-physics/10',
    badgeClass: 'border-physics/30 bg-physics/10 text-physics',
  },
};

const featuredTemplates = (['biology', 'chemistry', 'physics'] as ExperimentCategory[])
  .map((category) => getTemplatesByCategory(category)[0])
  .filter((template): template is ExperimentTemplate => Boolean(template));

const Index = () => {
  const { user, isGuest, signOut } = useAuth();
  const { resolvedTheme, setTheme } = useTheme();
  const location = useLocation();
  const [view, setView] = useState<View>('home');
  const [selectedCategory, setSelectedCategory] = useState<ExperimentCategory | null>(null);
  const [experiments, setExperiments] = useState<Experiment[]>([]);
  const [filteredExperiments, setFilteredExperiments] = useState<Experiment[]>([]);
  const [selectedExperiment, setSelectedExperiment] = useState<Experiment | null>(null);
  const [filterCategory, setFilterCategory] = useState<ExperimentCategory | 'all'>('all');
  const [libraryFilter, setLibraryFilter] = useState<LibraryFilter>('all');
  const [selectedTemplate, setSelectedTemplate] = useState<ExperimentTemplate | null>(null);
  const [compareExperiments, setCompareExperiments] = useState<Experiment[]>([]);
  const [showComparison, setShowComparison] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const loaded = storage.getExperiments();
    setExperiments(loaded);
    setFilteredExperiments(loaded);
  }, []);

  const displayName = (() => {
    const fullName = user?.user_metadata?.full_name;
    if (typeof fullName === 'string' && fullName.trim()) return fullName.trim();
    if (user?.email) return user.email.split('@')[0];
    return isGuest ? 'Guest' : 'Scientist';
  })();

  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const recentExperiments = [...experiments]
    .sort((first, second) => second.createdAt - first.createdAt)
    .slice(0, 4);

  const favoriteCount = experiments.filter((experiment) => experiment.isFavorite).length;
  const subjectCount = new Set(experiments.map((experiment) => experiment.category)).size;

  const handleCreateExperiment = () => {
    setSelectedCategory(null);
    setSelectedTemplate(null);
    setView('create');
  };

  const handleCategorySelect = (category: ExperimentCategory) => {
    setSelectedCategory(category);
    setView('create');
  };

  const handleBackToDashboard = () => {
    setSelectedCategory(null);
    setSelectedTemplate(null);
    setView('home');
  };

  const handleExperimentCreate = (experimentData: Omit<Experiment, 'id' | 'createdAt'>) => {
    const newExperiment: Experiment = {
      ...experimentData,
      id: Date.now().toString(),
      createdAt: Date.now(),
    };
    const updated = storage.addExperiment(newExperiment);
    setExperiments(updated);
    setFilteredExperiments(updated);
    setSelectedTemplate(null);
    setView('library');
    setSelectedExperiment(newExperiment);
    toast.success('Experiment created successfully!');
  };

  const handleExperimentDelete = (id: string) => {
    const updated = storage.deleteExperiment(id);
    setExperiments(updated);
    setFilteredExperiments(updated);
    toast.success('Experiment deleted');
  };

  const handleToggleFavorite = (id: string) => {
    const updated = storage.toggleFavorite(id);
    setExperiments(updated);
    setFilteredExperiments(updated);
    const experiment = updated.find((item) => item.id === id);
    toast.success(experiment?.isFavorite ? 'Added to favorites' : 'Removed from favorites');
  };

  const handleToggleBookmark = (id: string) => {
    const updated = storage.toggleBookmark(id);
    setExperiments(updated);
    setFilteredExperiments(updated);
    const experiment = updated.find((item) => item.id === id);
    toast.success(experiment?.isBookmarked ? 'Bookmarked' : 'Bookmark removed');
  };

  const handleDuplicate = (experiment: Experiment) => {
    const duplicated: Experiment = {
      ...experiment,
      id: Date.now().toString(),
      title: `${experiment.title} (Copy)`,
      createdAt: Date.now(),
      isFavorite: false,
      isBookmarked: false,
    };
    const updated = storage.addExperiment(duplicated);
    setExperiments(updated);
    setFilteredExperiments(updated);
    toast.success('Experiment duplicated!');
  };

  const handleAddToCompare = (experiment: Experiment) => {
    if (compareExperiments.some((item) => item.id === experiment.id)) {
      setCompareExperiments((current) => current.filter((item) => item.id !== experiment.id));
      toast.success('Removed from comparison');
    } else if (compareExperiments.length >= 4) {
      toast.error('Maximum 4 experiments can be compared');
    } else {
      setCompareExperiments((current) => [...current, experiment]);
      toast.success('Added to comparison');
    }
  };

  const handleTemplateSelect = (template: ExperimentTemplate) => {
    setSelectedTemplate(template);
    setSelectedCategory(template.category);
    setView('create');
  };

  const handleOpenGuidedLab = () => {
    const latestExperiment = [...experiments].sort((first, second) => second.createdAt - first.createdAt)[0];
    if (!latestExperiment) {
      toast.info('Create an experiment to open its live demo.');
      handleCreateExperiment();
      return;
    }
    setView('library');
    setSelectedExperiment(latestExperiment);
  };

  const navigationItems: NavigationItem[] = [
    { label: 'Dashboard', icon: LayoutDashboard, active: view === 'home', onSelect: handleBackToDashboard },
    { label: 'Create experiment', icon: Plus, active: view === 'create', onSelect: handleCreateExperiment },
    { label: 'Guided Lab', icon: Play, active: false, onSelect: handleOpenGuidedLab },
    { label: 'Free Mode', icon: Flame, active: location.pathname === '/free-mode', to: '/free-mode' },
    { label: 'Infinite Mode', icon: InfinityIcon, active: location.pathname === '/infinite-mode', to: '/infinite-mode' },
    { label: 'Simulation Hub', icon: Activity, active: location.pathname === '/simulations', to: '/simulations' },
    { label: 'Roadmap & Updates', icon: Sparkles, active: location.pathname === '/roadmap', to: '/roadmap' },
    { label: 'Pendulum Lab', icon: Activity, active: location.pathname === '/simulations/pendulum', to: '/simulations/pendulum' },
    { label: 'Projectile Motion Lab', icon: Target, active: location.pathname === '/simulations/projectile', to: '/simulations/projectile' },
    { label: 'Double Pendulum Lab', icon: GitCompare, active: location.pathname === '/simulations/double-pendulum', to: '/simulations/double-pendulum' },
    { label: 'Spring Lab', icon: Waves, active: location.pathname === '/simulations/spring', to: '/simulations/spring' },
    { label: 'Circuits Lab', icon: CircuitBoard, active: location.pathname === '/simulations/circuits', to: '/simulations/circuits' },
    { label: 'pH & Titration Lab', icon: TestTube, active: location.pathname === '/simulations/ph-titration', to: '/simulations/ph-titration' },
    { label: 'Cell Explorer', icon: Microscope, active: location.pathname === '/biology/cell-explorer', to: '/biology/cell-explorer' },
    { label: 'Reaction Lab', icon: Beaker, active: location.pathname === '/chemistry/reaction-lab', to: '/chemistry/reaction-lab' },
    { label: 'Experiment library', icon: Library, active: view === 'library', onSelect: () => setView('library') },
    { label: 'Templates', icon: BookOpen, active: view === 'templates', onSelect: () => setView('templates') },
  ];

  const renderNavigationItem = (item: NavigationItem) => {
    const Icon = item.icon;
    const className = cn(
      'w-full justify-start gap-3 px-3 text-sm',
      item.active
        ? 'bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90'
        : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
    );
    const content = (
      <>
        <Icon className="h-4 w-4" />
        <span className="flex-1 text-left">{item.label}</span>
      </>
    );
    const handleSelect = () => {
      item.onSelect?.();
      setMobileNavOpen(false);
    };

    if (item.to) {
      return (
        <Button key={item.label} asChild variant="ghost" className={className}>
          <Link to={item.to} onClick={handleSelect} aria-current={item.active ? 'page' : undefined}>
            {content}
          </Link>
        </Button>
      );
    }

    return (
      <Button
        key={item.label}
        type="button"
        variant="ghost"
        className={className}
        onClick={handleSelect}
        aria-current={item.active ? 'page' : undefined}
      >
        {content}
      </Button>
    );
  };

  const pageTitle = view === 'home'
    ? 'Dashboard'
    : view === 'create'
      ? 'Create experiment'
      : view === 'library'
        ? 'Experiment library'
        : 'Templates';

  const displayedExperiments = (() => {
    let result = [...filteredExperiments].sort((first, second) => second.createdAt - first.createdAt);
    if (filterCategory !== 'all') {
      result = result.filter((experiment) => experiment.category === filterCategory);
    }
    if (libraryFilter === 'favorites') {
      result = result.filter((experiment) => experiment.isFavorite);
    } else if (libraryFilter === 'bookmarked') {
      result = result.filter((experiment) => experiment.isBookmarked);
    }
    return result;
  })();

  const quickActions: QuickAction[] = [
    { label: 'Create an experiment', description: 'Start a new investigation from scratch.', icon: Plus, onSelect: handleCreateExperiment },
    {
      label: 'Guided Lab',
      description: experiments.length > 0 ? 'Continue with a live demo from your latest experiment.' : 'Create an experiment to begin a live demo.',
      icon: Play,
      onSelect: handleOpenGuidedLab,
    },
    { label: 'Free Mode', description: 'Combine science components and explore reactions.', icon: Flame, to: '/free-mode' },
    { label: 'Infinite Mode', description: 'Discover new scientific combinations.', icon: InfinityIcon, to: '/infinite-mode' },
    { label: 'Simulation Hub', description: 'Browse interactive virtual labs across science.', icon: Activity, to: '/simulations' },
    { label: 'Projectile Motion Lab', description: 'Explore launch angle, velocity, range, and gravity.', icon: Target, to: '/simulations/projectile' },
    { label: 'Double Pendulum Lab', description: 'Observe coupled motion and chaotic divergence.', icon: GitCompare, to: '/simulations/double-pendulum' },
    { label: 'Spring Lab', description: 'Measure harmonic motion, energy, and damping.', icon: Waves, to: '/simulations/spring' },
    { label: 'Circuits Lab', description: 'Build series and parallel circuits with live Ohm-law measurements.', icon: CircuitBoard, to: '/simulations/circuits' },
    { label: 'pH & Titration Lab', description: 'Track neutralization with a live pH curve and equivalence measurement.', icon: TestTube, to: '/simulations/ph-titration' },
    { label: 'Cell Explorer', description: 'Compare animal and plant cells and inspect organelles.', icon: Microscope, to: '/biology/cell-explorer' },
    { label: 'Reaction Lab', description: 'Balance equations and find limiting reagents.', icon: Beaker, to: '/chemistry/reaction-lab' },
  ];

  const toggleTheme = () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  const themeActionLabel = resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
  const ThemeIcon = resolvedTheme === 'dark' ? Sun : Moon;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:flex">
        <div className="flex h-20 items-center gap-3 px-6">
          <BrandMark className="h-10 w-10 shrink-0" />
          <div>
            <p className="text-base font-semibold leading-tight">Lab Dreamer</p>
            <p className="mt-1 text-xs text-sidebar-foreground/65">Your science workspace</p>
          </div>
        </div>

        <nav aria-label="Main navigation" className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 py-3">
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-sidebar-foreground/55">Workspace</p>
          {navigationItems.map(renderNavigationItem)}
        </nav>

        <div className="shrink-0 border-t border-sidebar-border p-4">
          <div className="mb-4 flex min-w-0 items-center gap-3">
            <Avatar className="h-9 w-9 shrink-0">
              <AvatarFallback className="bg-sidebar-accent text-sm text-sidebar-accent-foreground">{initials || 'S'}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{displayName}</p>
              <p className="truncate text-xs text-sidebar-foreground/60">{isGuest ? 'Guest session' : user?.email}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button asChild variant="ghost" size="sm" className="justify-start px-2 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
              <Link to="/settings">
                <Settings className="h-4 w-4" />
                Settings
              </Link>
            </Button>
            <Button variant="ghost" size="sm" className="justify-start px-2 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground" onClick={signOut}>
              <LogOut className="h-4 w-4" />
              {isGuest ? 'Exit guest' : 'Sign out'}
            </Button>
          </div>
          <div className="mt-3 flex gap-3 px-2 text-[11px] text-sidebar-foreground/60">
            <Link className="hover:text-sidebar-foreground" to="/terms">Terms</Link>
            <Link className="hover:text-sidebar-foreground" to="/privacy">Privacy</Link>
          </div>
        </div>
      </aside>

      <main className="min-h-screen min-w-0 lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open navigation">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="flex w-[min(20rem,85vw)] flex-col border-sidebar-border bg-sidebar p-0 text-sidebar-foreground">
                <SheetHeader className="flex h-20 flex-row items-center gap-3 border-b border-sidebar-border px-5 text-left">
                  <BrandMark className="h-9 w-9 shrink-0" />
                  <SheetTitle className="text-sidebar-foreground">Lab Dreamer</SheetTitle>
                </SheetHeader>
                <nav aria-label="Mobile navigation" className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 py-5 pb-36">
                  <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-sidebar-foreground/55">Workspace</p>
                  {navigationItems.map(renderNavigationItem)}
                </nav>
                <div className="absolute inset-x-0 bottom-0 border-t border-sidebar-border p-4">
                  <div className="mb-4 flex min-w-0 items-center gap-3">
                    <Avatar className="h-9 w-9 shrink-0">
                      <AvatarFallback className="bg-sidebar-accent text-sm text-sidebar-accent-foreground">{initials || 'S'}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{displayName}</p>
                      <p className="truncate text-xs text-sidebar-foreground/60">{isGuest ? 'Guest session' : user?.email}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Button asChild variant="ghost" size="sm" className="justify-start px-2 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                      <Link to="/settings" onClick={() => setMobileNavOpen(false)}>
                        <Settings className="h-4 w-4" />
                        Settings
                      </Link>
                    </Button>
                    <Button variant="ghost" size="sm" className="justify-start px-2 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground" onClick={() => { setMobileNavOpen(false); void signOut(); }}>
                      <LogOut className="h-4 w-4" />
                      {isGuest ? 'Exit guest' : 'Sign out'}
                    </Button>
                  </div>
                  <div className="mt-3 flex gap-3 px-2 text-[11px] text-sidebar-foreground/60">
                    <Link className="hover:text-sidebar-foreground" to="/terms" onClick={() => setMobileNavOpen(false)}>Terms</Link>
                    <Link className="hover:text-sidebar-foreground" to="/privacy" onClick={() => setMobileNavOpen(false)}>Privacy</Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            <div className="flex min-w-0 items-center gap-2 lg:hidden">
              <BrandMark className="h-5 w-5 shrink-0" />
              <span className="truncate text-sm font-semibold">Lab Dreamer</span>
            </div>
            <p className="hidden text-sm font-semibold lg:block">{pageTitle}</p>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={themeActionLabel} title={themeActionLabel}>
              <ThemeIcon className="h-4 w-4" />
            </Button>
            <Button asChild variant="ghost" size="icon" aria-label="Account settings" title="Account settings">
              <Link to="/settings"><Settings className="h-4 w-4" /></Link>
            </Button>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-10 lg:pt-8">
          <GuestModeBanner />

          {view !== 'home' && (
            <Button variant="ghost" size="sm" onClick={handleBackToDashboard} className="mb-5 -ml-2 text-muted-foreground">
              <ChevronRight className="h-4 w-4 rotate-180" />
              Back to dashboard
            </Button>
          )}

          {view === 'home' && (
            <div className="space-y-10">
              <section className="flex flex-col gap-6 border-b border-border pb-8 xl:flex-row xl:items-end xl:justify-between">
                <div className="max-w-2xl">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">Your personal laboratory</p>
                  <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">Welcome back, {displayName}</h1>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
                    Dream it. Build it. Experiment with it. Your next scientific discovery starts here.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button onClick={handleCreateExperiment} className="gap-2">
                    <Plus className="h-4 w-4" />
                    Create experiment
                  </Button>
                  <Button variant="outline" onClick={() => setView('templates')} className="gap-2">
                    <BookOpen className="h-4 w-4" />
                    Explore templates
                  </Button>
                </div>
              </section>

              <section aria-label="Your lab at a glance" className="grid grid-cols-3 border-b border-border pb-6 sm:divide-x sm:divide-border">
                <div className="pr-3 sm:px-6 sm:first:pl-0">
                  <p className="text-2xl font-semibold tabular-nums">{experiments.length}</p>
                  <p className="mt-1 text-xs text-muted-foreground sm:text-sm">Saved experiments</p>
                </div>
                <div className="px-3 sm:px-6">
                  <p className="text-2xl font-semibold tabular-nums">{favoriteCount}</p>
                  <p className="mt-1 text-xs text-muted-foreground sm:text-sm">Favorites</p>
                </div>
                <div className="pl-3 sm:px-6">
                  <p className="text-2xl font-semibold tabular-nums">{subjectCount}</p>
                  <p className="mt-1 text-xs text-muted-foreground sm:text-sm">Subject areas</p>
                </div>
              </section>

              <section className="space-y-4">
                <div>
                  <h2 className="text-xl font-semibold">Choose your next move</h2>
                  <p className="mt-1 text-sm text-muted-foreground">Pick up a project or step into a different kind of lab.</p>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
                  {quickActions.map((action) => {
                    const Icon = action.icon;
                    const content = (
                      <>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold text-foreground">{action.label}</span>
                          <span className="mt-1 block text-sm font-normal leading-snug text-muted-foreground">{action.description}</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </>
                    );
                    const className = 'group h-full min-h-28 w-full justify-start gap-4 whitespace-normal rounded-lg border-border bg-card p-4 text-left transition-colors hover:border-primary/50 hover:bg-accent/40 sm:p-5';

                    return action.to ? (
                      <Button key={action.label} asChild variant="outline" className={className}>
                        <Link to={action.to}>{content}</Link>
                      </Button>
                    ) : (
                      <Button key={action.label} type="button" variant="outline" className={className} onClick={action.onSelect}>
                        {content}
                      </Button>
                    );
                  })}
                </div>
              </section>

              <section className="space-y-4">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold">Recent experiments</h2>
                    <p className="mt-1 text-sm text-muted-foreground">Your latest work, ready to reopen.</p>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setView('library')} className="shrink-0 gap-1">
                    View library <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>

                {recentExperiments.length > 0 ? (
                  <div className="divide-y divide-border rounded-lg border border-border bg-card">
                    {recentExperiments.map((experiment) => {
                      const category = categoryMeta[experiment.category];
                      const Icon = category.icon;
                      return (
                        <div key={experiment.id} className="flex items-center gap-3 px-3 py-3 sm:gap-4 sm:px-4">
                          <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-md', category.surfaceClass)}>
                            <Icon className={cn('h-5 w-5', category.iconClass)} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold">{experiment.title}</p>
                            <p className="mt-1 hidden line-clamp-1 text-sm text-muted-foreground sm:block">{experiment.description}</p>
                          </div>
                          <Badge variant="outline" className={cn('hidden capitalize sm:inline-flex', category.badgeClass)}>{category.label}</Badge>
                          <span className="hidden shrink-0 text-xs text-muted-foreground md:block">{format(new Date(experiment.createdAt), 'MMM d, yyyy')}</span>
                          <Button variant="ghost" size="icon" aria-label={`Open ${experiment.title}`} onClick={() => setSelectedExperiment(experiment)}>
                            <ChevronRight className="h-4 w-4" />
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex flex-col items-start gap-4 rounded-lg border border-dashed border-border px-5 py-7 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                        <FlaskConical className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-medium">Your lab is ready for its first experiment.</p>
                        <p className="mt-1 text-sm text-muted-foreground">Create one from scratch or start with a classroom-ready template.</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" onClick={handleCreateExperiment} className="shrink-0">Create experiment</Button>
                  </div>
                )}
              </section>

              <section className="space-y-4">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold">Explore experiment templates</h2>
                    <p className="mt-1 text-sm text-muted-foreground">Start from real, classroom-ready investigations across science.</p>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setView('templates')} className="shrink-0 gap-1">
                    Browse all <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {featuredTemplates.map((template) => {
                    const category = categoryMeta[template.category];
                    const Icon = category.icon;
                    return (
                      <Button
                        key={template.id}
                        type="button"
                        variant="outline"
                        onClick={() => handleTemplateSelect(template)}
                        className="group h-full min-h-48 w-full flex-col items-stretch justify-between gap-5 whitespace-normal rounded-lg border-border bg-card p-4 text-left transition-colors hover:border-primary/50 hover:bg-accent/40 sm:p-5"
                      >
                        <span className="flex w-full items-start justify-between gap-3">
                          <span className={cn('flex h-10 w-10 items-center justify-center rounded-md', category.surfaceClass)}>
                            <Icon className={cn('h-5 w-5', category.iconClass)} />
                          </span>
                          <Badge variant="outline" className="capitalize">{template.difficulty}</Badge>
                        </span>
                        <span className="block w-full">
                          <span className="block font-semibold leading-snug text-foreground">{template.title}</span>
                          <span className="mt-2 line-clamp-2 block text-sm font-normal leading-relaxed text-muted-foreground">{template.description}</span>
                        </span>
                        <span className="flex w-full items-center justify-between text-xs text-muted-foreground">
                          <span>{category.label} <span aria-hidden="true">·</span> {template.duration}</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </Button>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {view === 'create' && !selectedCategory && (
            <section className="space-y-6">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">New investigation</p>
                <h1 className="text-2xl font-semibold sm:text-3xl">Choose a discipline</h1>
                <p className="mt-2 text-muted-foreground">Select a scientific field to design your experiment.</p>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <CategoryCard category="biology" onClick={() => handleCategorySelect('biology')} />
                <CategoryCard category="chemistry" onClick={() => handleCategorySelect('chemistry')} />
                <CategoryCard category="physics" onClick={() => handleCategorySelect('physics')} />
              </div>
              <Button variant="outline" onClick={() => setView('templates')} className="gap-2">
                <BookOpen className="h-4 w-4" />
                Start with a template
              </Button>
            </section>
          )}

          {view === 'create' && selectedCategory && (
            <ExperimentForm
              category={selectedCategory}
              onSubmit={handleExperimentCreate}
              onCancel={handleBackToDashboard}
              initialData={selectedTemplate || undefined}
            />
          )}

          {view === 'templates' && (
            <TemplateLibrary onSelectTemplate={handleTemplateSelect} onBack={handleBackToDashboard} />
          )}

          {view === 'library' && (
            <div className="space-y-6">
              <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">Your work</p>
                  <h1 className="text-2xl font-semibold sm:text-3xl">Experiment library</h1>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {experiments.length} saved experiment{experiments.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <Tabs value={filterCategory} onValueChange={(value) => setFilterCategory(value as ExperimentCategory | 'all')}>
                  <TabsList className="w-full justify-start sm:w-auto">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="biology">Biology</TabsTrigger>
                    <TabsTrigger value="chemistry">Chemistry</TabsTrigger>
                    <TabsTrigger value="physics">Physics</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button variant={libraryFilter === 'all' ? 'default' : 'outline'} size="sm" onClick={() => setLibraryFilter('all')}>
                  All ({experiments.length})
                </Button>
                <Button variant={libraryFilter === 'favorites' ? 'default' : 'outline'} size="sm" onClick={() => setLibraryFilter('favorites')} className="gap-2">
                  <Heart className="h-4 w-4" /> Favorites ({favoriteCount})
                </Button>
                <Button variant={libraryFilter === 'bookmarked' ? 'default' : 'outline'} size="sm" onClick={() => setLibraryFilter('bookmarked')} className="gap-2">
                  <Bookmark className="h-4 w-4" /> Bookmarked ({experiments.filter((item) => item.isBookmarked).length})
                </Button>
                {compareExperiments.length > 0 && (
                  <Button size="sm" onClick={() => setShowComparison(true)} className="ml-auto gap-2">
                    <GitCompare className="h-4 w-4" /> Compare ({compareExperiments.length})
                  </Button>
                )}
              </div>

              <ExperimentSearch experiments={experiments} onFilteredResults={setFilteredExperiments} />

              {displayedExperiments.length === 0 ? (
                <div className="rounded-lg border border-dashed border-border px-5 py-14 text-center">
                  <FlaskConical className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                  <h2 className="text-lg font-semibold">
                    {libraryFilter === 'favorites' ? 'No favorites yet' : libraryFilter === 'bookmarked' ? 'No bookmarked experiments' : 'No experiments found'}
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                    {libraryFilter === 'favorites'
                      ? 'Favorite an experiment to keep it close at hand.'
                      : libraryFilter === 'bookmarked'
                        ? 'Bookmark an experiment to return to it later.'
                        : experiments.length > 0
                          ? 'Try a different search or category filter.'
                          : 'Create your first experiment or start from a template.'}
                  </p>
                  {experiments.length === 0 && (
                    <Button className="mt-5" onClick={handleCreateExperiment}>Create experiment</Button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                  {displayedExperiments.map((experiment) => (
                    <ExperimentCard
                      key={experiment.id}
                      experiment={experiment}
                      onDelete={handleExperimentDelete}
                      onView={setSelectedExperiment}
                      onToggleFavorite={handleToggleFavorite}
                      onToggleBookmark={handleToggleBookmark}
                      onDuplicate={handleDuplicate}
                      onAddToCompare={handleAddToCompare}
                      isInCompare={compareExperiments.some((item) => item.id === experiment.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {selectedExperiment && (
        <ExperimentDetail experiment={selectedExperiment} onClose={() => setSelectedExperiment(null)} />
      )}

      {showComparison && compareExperiments.length > 0 && (
        <ExperimentComparison
          experiments={compareExperiments}
          onRemove={(id) => setCompareExperiments((current) => current.filter((experiment) => experiment.id !== id))}
          onClose={() => setShowComparison(false)}
        />
      )}
    </div>
  );
};

export default Index;
