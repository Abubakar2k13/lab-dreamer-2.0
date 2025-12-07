import { useState, useEffect } from 'react';
import { Experiment, ExperimentCategory } from '@/types/experiment';
import { storage } from '@/lib/storage';
import { CategoryCard } from '@/components/CategoryCard';
import { ExperimentForm } from '@/components/ExperimentForm';
import { ExperimentCard } from '@/components/ExperimentCard';
import { ExperimentDetail } from '@/components/ExperimentDetail';
import { ExperimentSearch } from '@/components/ExperimentSearch';
import { TemplateLibrary } from '@/components/TemplateLibrary';
import { ExperimentTemplate } from '@/lib/experimentTemplates';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, FlaskConical, LogOut, Flame, BookTemplate, Settings } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { Link } from 'react-router-dom';
import { GuestModeBanner } from '@/components/GuestModeBanner';

type View = 'home' | 'create' | 'library' | 'templates';

const Index = () => {
  const { signOut } = useAuth();
  const [view, setView] = useState<View>('home');
  const [selectedCategory, setSelectedCategory] = useState<ExperimentCategory | null>(null);
  const [experiments, setExperiments] = useState<Experiment[]>([]);
  const [filteredExperiments, setFilteredExperiments] = useState<Experiment[]>([]);
  const [selectedExperiment, setSelectedExperiment] = useState<Experiment | null>(null);
  const [filterCategory, setFilterCategory] = useState<ExperimentCategory | 'all'>('all');
  const [selectedTemplate, setSelectedTemplate] = useState<ExperimentTemplate | null>(null);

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
    setSelectedExperiment(newExperiment); // Open details to show AI prediction immediately
    toast.success('Experiment created successfully!');
  };

  const handleExperimentDelete = (id: string) => {
    const updated = storage.deleteExperiment(id);
    setExperiments(updated);
    setFilteredExperiments(updated);
    toast.success('Experiment deleted');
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

  const displayedExperiments = filterCategory === 'all' 
    ? filteredExperiments 
    : filteredExperiments.filter(exp => exp.category === filterCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <GuestModeBanner />
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between gap-3 mb-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <FlaskConical className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-4xl font-bold">Scientific Experiment Builder</h1>
                <p className="text-muted-foreground">Design and test your experiments virtually</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Link to="/free-mode">
                <Button variant="outline">
                  <Flame className="w-4 h-4 mr-2" />
                  Free Mode
                </Button>
              </Link>
              <Link to="/settings">
                <Button variant="ghost" size="icon">
                  <Settings className="w-4 h-4" />
                </Button>
              </Link>
              <Button variant="ghost" onClick={signOut}>
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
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
            <TabsList className="grid w-full max-w-2xl grid-cols-3">
              <TabsTrigger value="create">Create Experiment</TabsTrigger>
              <TabsTrigger value="templates">
                <BookTemplate className="w-4 h-4 mr-2" />
                Templates
              </TabsTrigger>
              <TabsTrigger value="library">
                My Library ({experiments.length})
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
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Experiment Library</h2>
                  <p className="text-muted-foreground">
                    {experiments.length} experiment{experiments.length !== 1 ? 's' : ''} saved
                  </p>
                </div>
                <Tabs value={filterCategory} onValueChange={(v) => setFilterCategory(v as ExperimentCategory | 'all')}>
                  <TabsList>
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="biology">Biology</TabsTrigger>
                    <TabsTrigger value="chemistry">Chemistry</TabsTrigger>
                    <TabsTrigger value="physics">Physics</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              <ExperimentSearch 
                experiments={experiments}
                onFilteredResults={handleFilteredResults}
              />

              {displayedExperiments.length === 0 ? (
                <div className="text-center py-16">
                  <FlaskConical className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">No experiments yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Create your first experiment to get started
                  </p>
                  <Button onClick={() => setView('home')}>Create Experiment</Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {displayedExperiments.map((experiment) => (
                    <ExperimentCard
                      key={experiment.id}
                      experiment={experiment}
                      onDelete={handleExperimentDelete}
                      onView={setSelectedExperiment}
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
      </div>
    </div>
  );
};

export default Index;
