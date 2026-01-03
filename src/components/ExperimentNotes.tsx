import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Plus, Trash2, Edit2, Check, X, StickyNote, Clock } from 'lucide-react';
import { format } from 'date-fns';

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

interface ExperimentNotesProps {
  experimentId: string;
}

const NOTES_STORAGE_KEY = 'experiment-notes';

export function ExperimentNotes({ experimentId }: ExperimentNotesProps) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  useEffect(() => {
    loadNotes();
  }, [experimentId]);

  const loadNotes = () => {
    try {
      const allNotes = JSON.parse(localStorage.getItem(NOTES_STORAGE_KEY) || '{}');
      setNotes(allNotes[experimentId] || []);
    } catch {
      setNotes([]);
    }
  };

  const saveNotes = (updatedNotes: Note[]) => {
    try {
      const allNotes = JSON.parse(localStorage.getItem(NOTES_STORAGE_KEY) || '{}');
      allNotes[experimentId] = updatedNotes;
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(allNotes));
      setNotes(updatedNotes);
    } catch (error) {
      console.error('Error saving notes:', error);
    }
  };

  const handleAddNote = () => {
    if (!newTitle.trim() || !newContent.trim()) return;

    const note: Note = {
      id: Date.now().toString(),
      title: newTitle.trim(),
      content: newContent.trim(),
      createdAt: Date.now(),
      updatedAt: Date.now()
    };

    saveNotes([note, ...notes]);
    setNewTitle('');
    setNewContent('');
    setIsAdding(false);
  };

  const handleEditNote = (note: Note) => {
    setEditingId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
  };

  const handleSaveEdit = (id: string) => {
    if (!editTitle.trim() || !editContent.trim()) return;

    const updatedNotes = notes.map(note =>
      note.id === id
        ? { ...note, title: editTitle.trim(), content: editContent.trim(), updatedAt: Date.now() }
        : note
    );

    saveNotes(updatedNotes);
    setEditingId(null);
    setEditTitle('');
    setEditContent('');
  };

  const handleDeleteNote = (id: string) => {
    const updatedNotes = notes.filter(note => note.id !== id);
    saveNotes(updatedNotes);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
    setEditContent('');
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <StickyNote className="w-5 h-5 text-primary" />
            <CardTitle className="text-lg">Notes & Observations</CardTitle>
            {notes.length > 0 && (
              <Badge variant="secondary">{notes.length}</Badge>
            )}
          </div>
          {!isAdding && (
            <Button size="sm" onClick={() => setIsAdding(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Note
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {isAdding && (
          <div className="mb-4 p-4 border rounded-lg bg-muted/30">
            <Input
              placeholder="Note title..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="mb-2"
            />
            <Textarea
              placeholder="Write your observation or note here..."
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              rows={3}
            />
            <div className="flex gap-2 mt-3">
              <Button size="sm" onClick={handleAddNote}>
                <Check className="w-4 h-4 mr-2" />
                Save Note
              </Button>
              <Button 
                size="sm" 
                variant="ghost" 
                onClick={() => {
                  setIsAdding(false);
                  setNewTitle('');
                  setNewContent('');
                }}
              >
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
            </div>
          </div>
        )}

        <ScrollArea className="max-h-[300px]">
          {notes.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <StickyNote className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No notes yet</p>
              <p className="text-sm">Add observations during your experiment</p>
            </div>
          ) : (
            <div className="space-y-3">
              {notes.map((note) => (
                <div 
                  key={note.id} 
                  className="p-4 border rounded-lg bg-card hover:bg-muted/30 transition-colors"
                >
                  {editingId === note.id ? (
                    <div>
                      <Input
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="mb-2"
                      />
                      <Textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        rows={3}
                      />
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" onClick={() => handleSaveEdit(note.id)}>
                          <Check className="w-4 h-4 mr-2" />
                          Save
                        </Button>
                        <Button size="sm" variant="ghost" onClick={cancelEdit}>
                          <X className="w-4 h-4 mr-2" />
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold">{note.title}</h4>
                        <div className="flex gap-1">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-7 w-7"
                            onClick={() => handleEditNote(note)}
                          >
                            <Edit2 className="w-3 h-3" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-7 w-7 text-destructive hover:text-destructive"
                            onClick={() => handleDeleteNote(note.id)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1 whitespace-pre-wrap">
                        {note.content}
                      </p>
                      <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>
                          {note.updatedAt !== note.createdAt 
                            ? `Updated ${format(note.updatedAt, 'MMM d, yyyy h:mm a')}`
                            : format(note.createdAt, 'MMM d, yyyy h:mm a')
                          }
                        </span>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
