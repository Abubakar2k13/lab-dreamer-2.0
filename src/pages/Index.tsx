import { useState, useEffect } from 'react';
import { Experiment, ExperimentCategory } from '@/types/experiment';
import { storage } from '@/lib/storage';
import { CategoryCard } from '@/components/CategoryCard';
import { ExperimentForm } from '@/components/ExperimentForm';
import { ExperimentCard } from '@/components/ExperimentCard';
import { ExperimentDetail } from '@/components/ExperimentDetail';
import { ExperimentSearch } from '@/components/ExperimentSearch';
import { ExperimentComparison } from '@/components/ExperimentComparison';
import { TemplateLibrary } from '@/components/TemplateLibrary';
import { ExperimentTemplate } from '@/lib/experimentTemplates';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, FlaskConical, LogOut, Flame, BookTemplate, Settings, Heart, Bookmark, GitCompare, Infinity } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { Link } from 'react-router-dom';
import { GuestModeBanner } from '@/components/GuestModeBanner';

type View = 'home' | 'create' | 'library' | 'templates';
type LibraryFilter = 'all' | 'favorites' | 'bookmarked';

const Index = () => {
  const { signOut } = useAuth();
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

  useEffect(() => {
    const loaded = storage.getExperiments();
    setExperiments(loaded);
    setFilteredExperiments(loaded);
  }, []);

  const handleCategorySelect = (category: ExperimentCategory) => {
    setSelectedCategory(category);
    setView('create');
  };

  const handleExperimentCreate = (experimentData: Omit<Experiment, 'id' | 'createdAt'>) => {
    const newExperiment: Experiment = {
      ...experimentData,
      id: Date.now().toString(),
      createdAt: Date.now()
    };
    const updated = storage.addExperiment(newExperiment);
    setExperiments(updated);
    setFilteredExperiments(updated);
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
    const exp = updated.find(e => e.id === id);
    toast.success(exp?.isFavorite ? 'Added to favorites' : 'Removed from favorites');
  };

  const handleToggleBookmark = (id: string) => {
    const updated = storage.toggleBookmark(id);
    setExperiments(updated);
    setFilteredExperiments(updated);
    const exp = updated.find(e => e.id === id);
    toast.success(exp?.isBookmarked ? 'Bookmarked' : 'Bookmark removed');
  };

  const handleDuplicate = (experiment: Experiment) => {
    const duplicated: Experiment = {
      ...experiment,
      id: Date.now().toString(),
      title: `${experiment.title} (Copy)`,
      createdAt: Date.now(),
      isFavorite: false,
      isBookmarked: false
    };
    const updated = storage.addExperiment(duplicated);
    setExperiments(updated);
    setFilteredExperiments(updated);
    toast.success('Experiment duplicated!');
  };

  const handleAddToCompare = (experiment: Experiment) => {
    if (compareExperiments.find(e => e.id === experiment.id)) {
      setCompareExperiments(prev => prev.filter(e => e.id !== experiment.id));
      toast.success('Removed from comparison');
    } else if (compareExperiments.length >= 4) {
      toast.error('Maximum 4 experiments can be compared');
    } else {
      setCompareExperiments(prev => [...prev, experiment]);
      toast.success('Added to comparison');
    }
  };

  const handleBack = () => {
    setSelectedCategory(null);
    setView('home');
  };

  const handleFilteredResults = (filtered: Experiment[]) => {
    setFilteredExperiments(filtered);
  };

  const handleTemplateSelect = (template: ExperimentTemplate) => {
    setSelectedTemplate(template);
    setSelectedCategory(template.category);
    setView('create');
  };

  // Apply both category and library filters
  const getDisplayedExperiments = () => {
    let result = filteredExperiments;
    
    // Filter by category
    if (filterCategory !== 'all') {
      result = result.filter(exp => exp.category === filterCategory);
    }
    
    // Filter by library type
    if (libraryFilter === 'favorites') {
      result = result.filter(exp => exp.isFavorite);
    } else if (libraryFilter === 'bookmarked') {
      result = result.filter(exp => exp.isBookmarked);
    }
    
    return result;
  };

  const displayedExperiments = getDisplayedExperiments();
  const favoriteCount = experiments.filter(e => e.isFavorite).length;
  const bookmarkCount = experiments.filter(e => e.isBookmarked).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <GuestModeBanner />
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <FlaskConical className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-4xl font-bold">Scientific Experiment Builder</h1>
                <p className="text-sm sm:text-base text-muted-foreground">Design and test your experiments virtually</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 sm:gap-3 w-full sm:w-auto">
              <Link to="/infinite-mode" className="flex-1 sm:flex-none">
                <Button variant="outline" className="w-full sm:w-auto" size="sm">
                  <Infinity className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Infinite Mode</span>
                  <span className="sm:hidden">Infinite</span>
                </Button>
              </Link>
              <Link to="/free-mode" className="flex-1 sm:flex-none">
                <Button variant="outline" className="w-full sm:w-auto" size="sm">
                  <Flame className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Free Mode</span>
                  <span className="sm:hidden">Free</span>
                </Button>
              </Link>
              <Link to="/settings">
                <Button variant="ghost" size="icon">
                  <Settings className="w-4 h-4" />
                </Button>
              </Link>
              <Button variant="ghost" onClick={signOut} size="sm">
                <LogOut className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Sign Out</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Navigation */}
        {view !== 'home' && (
          <div className="mb-6">
            <Button variant="ghost" onClick={handleBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </div>
        )}

        {/* Home View */}
        {view === 'home' && (
          <Tabs defaultValue="create" className="space-y-6">
            <TabsList className="grid w-full max-w-2xl grid-cols-3 text-xs sm:text-sm">
              <TabsTrigger value="create" className="px-2 sm:px-4">
                <span className="hidden sm:inline">Create Experiment</span>
                <span className="sm:hidden">Create</span>
              </TabsTrigger>
              <TabsTrigger value="templates" className="px-2 sm:px-4">
                <BookTemplate className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Templates</span>
              </TabsTrigger>
              <TabsTrigger value="library" className="px-2 sm:px-4">
                <span className="hidden sm:inline">My Library</span>
                <span className="sm:hidden">Library</span>
                <span className="ml-1">({experiments.length})</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="create" className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Choose a Category</h2>
                <p className="text-muted-foreground mb-6">
                  Select a scientific discipline to begin designing your experiment from scratch
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <CategoryCard category="biology" onClick={() => handleCategorySelect('biology')} />
                <CategoryCard category="chemistry" onClick={() => handleCategorySelect('chemistry')} />
                <CategoryCard category="physics" onClick={() => handleCategorySelect('physics')} />
              </div>
            </TabsContent>

            <TabsContent value="templates" className="space-y-6">
              <TemplateLibrary 
                onSelectTemplate={handleTemplateSelect}
                onBack={() => {}}
              />
            </TabsContent>

            <TabsContent value="library" className="space-y-6">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">Experiment Library</h2>
                    <p className="text-sm text-muted-foreground">
                      {experiments.length} experiment{experiments.length !== 1 ? 's' : ''} saved
                    </p>
                  </div>
                  <Tabs value={filterCategory} onValueChange={(v) => setFilterCategory(v as ExperimentCategory | 'all')}>
                    <TabsList className="text-xs sm:text-sm">
                      <TabsTrigger value="all" className="px-2 sm:px-3">All</TabsTrigger>
                      <TabsTrigger value="biology" className="px-2 sm:px-3">Bio</TabsTrigger>
                      <TabsTrigger value="chemistry" className="px-2 sm:px-3">Chem</TabsTrigger>
                      <TabsTrigger value="physics" className="px-2 sm:px-3">Phys</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
                
                {/* Library filter tabs */}
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={libraryFilter === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setLibraryFilter('all')}
                  >
                    All ({experiments.length})
                  </Button>
                  <Button
                    variant={libraryFilter === 'favorites' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setLibraryFilter('favorites')}
                    className="gap-1 sm:gap-2"
                  >
                    <Heart className="w-4 h-4" />
                    <span className="hidden sm:inline">Favorites</span> ({favoriteCount})
                  </Button>
                  <Button
                    variant={libraryFilter === 'bookmarked' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setLibraryFilter('bookmarked')}
                    className="gap-1 sm:gap-2"
                  >
                    <Bookmark className="w-4 h-4" />
                    <span className="hidden sm:inline">Bookmarked</span> ({bookmarkCount})
                  </Button>
                  {compareExperiments.length > 0 && (
                    <Button
                      size="sm"
                      onClick={() => setShowComparison(true)}
                      className="gap-1 sm:gap-2 ml-auto"
                    >
                      <GitCompare className="w-4 h-4" />
                      Compare ({compareExperiments.length})
                    </Button>
                  )}
                </div>
              </div>

              <ExperimentSearch 
                experiments={experiments}
                onFilteredResults={handleFilteredResults}
              />

              {displayedExperiments.length === 0 ? (
                <div className="text-center py-16">
                  <FlaskConical className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">
                    {libraryFilter === 'favorites' ? 'No favorites yet' : 
                     libraryFilter === 'bookmarked' ? 'No bookmarked experiments' : 
                     'No experiments yet'}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {libraryFilter === 'favorites' ? 'Mark experiments as favorites to see them here' : 
                     libraryFilter === 'bookmarked' ? 'Bookmark experiments to see them here' : 
                     'Create your first experiment to get started'}
                  </p>
                  {libraryFilter === 'all' && (
                    <Button onClick={() => setView('home')}>Create Experiment</Button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                      isInCompare={compareExperiments.some(e => e.id === experiment.id)}
                    />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        )}

        {/* Create View */}
        {view === 'create' && selectedCategory && (
          <ExperimentForm
            category={selectedCategory}
            onSubmit={handleExperimentCreate}
            onCancel={handleBack}
            initialData={selectedTemplate || undefined}
          />
        )}

        {/* Detail Modal */}
        {selectedExperiment && (
          <ExperimentDetail
            experiment={selectedExperiment}
            onClose={() => setSelectedExperiment(null)}
          />
        )}

        {/* Comparison Modal */}
        {showComparison && compareExperiments.length > 0 && (
          <ExperimentComparison
            experiments={compareExperiments}
            onRemove={(id) => setCompareExperiments(prev => prev.filter(e => e.id !== id))}
            onClose={() => setShowComparison(false)}
          />
        )}
      </div>
    </div>
  );
};

export default Index;
