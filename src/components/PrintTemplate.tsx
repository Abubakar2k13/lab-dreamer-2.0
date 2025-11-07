import { ExperimentTemplate } from '@/lib/experimentTemplates';
import { Clock, Users, Target, CheckCircle2, AlertCircle, Beaker } from 'lucide-react';

interface PrintTemplateProps {
  template: ExperimentTemplate;
}

export function PrintTemplate({ template }: PrintTemplateProps) {
  const difficultyColors = {
    beginner: 'text-green-700',
    intermediate: 'text-yellow-700',
    advanced: 'text-red-700'
  };

  const safetyColors = {
    safe: 'text-green-600',
    caution: 'text-yellow-600',
    dangerous: 'text-red-600'
  };

  return (
    <div className="print:block hidden">
      <style>
        {`
          @media print {
            body * {
              visibility: hidden;
            }
            .print-container, .print-container * {
              visibility: visible;
            }
            .print-container {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
            }
            @page {
              margin: 1.5cm;
            }
          }
        `}
      </style>
      <div className="print-container p-8 max-w-4xl mx-auto bg-white text-black">
        {/* Header */}
        <div className="mb-6 border-b-2 border-gray-800 pb-4">
          <h1 className="text-3xl font-bold mb-2">{template.title}</h1>
          <p className="text-gray-700 mb-3">{template.description}</p>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{template.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>{template.ageRange}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`font-semibold ${difficultyColors[template.difficulty]}`}>
                Difficulty: {template.difficulty}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <AlertCircle className={`w-4 h-4 ${safetyColors[template.preValidation.safetyLevel]}`} />
              <span>Safety: {template.preValidation.safetyLevel}</span>
            </div>
          </div>
        </div>

        {/* Learning Objectives */}
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
            <Target className="w-5 h-5" />
            Learning Objectives
          </h2>
          <ul className="space-y-2 ml-4">
            {template.learningObjectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Materials */}
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
            <Beaker className="w-5 h-5" />
            Materials Required
          </h2>
          <div className="grid grid-cols-2 gap-2 ml-4">
            {template.materials.map((material, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-black flex-shrink-0" />
                {material}
              </div>
            ))}
          </div>
        </div>

        {/* Procedure */}
        <div className="mb-6 break-inside-avoid">
          <h2 className="text-xl font-bold mb-3">Procedure</h2>
          <div className="space-y-3 ml-4">
            {template.steps.map((step, idx) => (
              <div key={idx} className="flex gap-3">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-black font-bold flex-shrink-0">
                  {idx + 1}
                </div>
                <p className="pt-1">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Expected Results */}
        <div className="mb-6 break-inside-avoid">
          <h2 className="text-xl font-bold mb-2">Expected Results</h2>
          <div className="border-2 border-gray-800 rounded p-4 ml-4">
            <p>{template.expectedResults}</p>
          </div>
        </div>

        {/* Formulas */}
        {template.formulas && template.formulas.length > 0 && (
          <div className="mb-6 break-inside-avoid">
            <h2 className="text-xl font-bold mb-3">Key Formulas</h2>
            <div className="space-y-2 ml-4">
              {template.formulas.map((formula, idx) => (
                <div key={idx} className="font-mono text-sm border border-gray-800 rounded p-3">
                  {formula}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Safety Notes */}
        <div className="mb-6 break-inside-avoid">
          <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Safety Notes
          </h2>
          <div className="border-2 border-yellow-600 bg-yellow-50 rounded p-4 ml-4">
            <p>{template.safetyNotes}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-4 border-t border-gray-400 text-sm text-gray-600">
          <p>AI Pre-Validation: {template.preValidation.scientificAccuracy}% Scientific Accuracy</p>
          <p>Generated from Experiment Template Library</p>
        </div>
      </div>
    </div>
  );
}