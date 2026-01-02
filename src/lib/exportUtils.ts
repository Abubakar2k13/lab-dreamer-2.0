import { Experiment } from '@/types/experiment';

export const exportToJSON = (experiment: Experiment): void => {
  const dataStr = JSON.stringify(experiment, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
  
  const link = document.createElement('a');
  link.setAttribute('href', dataUri);
  link.setAttribute('download', `${experiment.title.replace(/\s+/g, '_')}.json`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToPDF = (experiment: Experiment): void => {
  // Create a printable HTML content
  const categoryColors: Record<string, string> = {
    biology: '#22c55e',
    chemistry: '#f97316',
    physics: '#3b82f6'
  };
  
  const color = categoryColors[experiment.category] || '#7c3aed';
  
  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${experiment.title}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      padding: 40px;
      max-width: 800px;
      margin: 0 auto;
      color: #1a1a1a;
      line-height: 1.6;
    }
    .header { 
      border-bottom: 3px solid ${color}; 
      padding-bottom: 20px; 
      margin-bottom: 30px;
    }
    .title { 
      font-size: 28px; 
      font-weight: bold; 
      color: #1a1a1a;
      margin-bottom: 8px;
    }
    .badge {
      display: inline-block;
      padding: 4px 12px;
      background: ${color}20;
      color: ${color};
      border-radius: 4px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      margin-bottom: 10px;
    }
    .meta { color: #666; font-size: 14px; }
    .section { margin-bottom: 25px; }
    .section-title { 
      font-size: 18px; 
      font-weight: 600; 
      color: ${color};
      margin-bottom: 12px;
      padding-bottom: 6px;
      border-bottom: 1px solid #eee;
    }
    .description { color: #444; }
    .materials-grid { 
      display: grid; 
      grid-template-columns: repeat(2, 1fr); 
      gap: 8px; 
    }
    .material-item { 
      display: flex; 
      align-items: center; 
      gap: 8px;
      font-size: 14px;
    }
    .material-dot { 
      width: 6px; 
      height: 6px; 
      border-radius: 50%; 
      background: ${color}; 
    }
    .step { 
      display: flex; 
      gap: 15px; 
      margin-bottom: 15px; 
    }
    .step-number { 
      width: 28px; 
      height: 28px; 
      border-radius: 50%; 
      background: ${color}20; 
      color: ${color};
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 14px;
      flex-shrink: 0;
    }
    .step-text { font-size: 14px; color: #444; padding-top: 4px; }
    .expected { 
      background: #f0fdf4; 
      border: 1px solid #bbf7d0;
      border-radius: 8px; 
      padding: 15px;
      color: #166534;
    }
    .safety { 
      background: #fef2f2; 
      border: 1px solid #fecaca;
      border-radius: 8px; 
      padding: 15px;
      color: #991b1b;
    }
    .formula { 
      font-family: monospace; 
      background: #f3f4f6; 
      padding: 8px 12px;
      border-radius: 4px;
      font-size: 14px;
      margin-bottom: 8px;
    }
    @media print {
      body { padding: 20px; }
      .section { break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="badge">${experiment.category}</div>
    <h1 class="title">${experiment.title}</h1>
    <p class="meta">Created: ${new Date(experiment.createdAt).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })}</p>
  </div>

  <div class="section">
    <h2 class="section-title">Description</h2>
    <p class="description">${experiment.description}</p>
  </div>

  <div class="section">
    <h2 class="section-title">Materials Needed</h2>
    <div class="materials-grid">
      ${experiment.materials.map(m => `
        <div class="material-item">
          <span class="material-dot"></span>
          <span>${m}</span>
        </div>
      `).join('')}
    </div>
  </div>

  <div class="section">
    <h2 class="section-title">Procedure</h2>
    ${experiment.steps.map((step, i) => `
      <div class="step">
        <span class="step-number">${i + 1}</span>
        <p class="step-text">${step}</p>
      </div>
    `).join('')}
  </div>

  <div class="section">
    <h2 class="section-title">Expected Results</h2>
    <div class="expected">
      ${experiment.expectedResults}
    </div>
  </div>

  ${experiment.formulas && experiment.formulas.length > 0 ? `
    <div class="section">
      <h2 class="section-title">Formulas</h2>
      ${experiment.formulas.map(f => `<div class="formula">${f}</div>`).join('')}
    </div>
  ` : ''}

  ${experiment.safetyNotes ? `
    <div class="section">
      <h2 class="section-title">⚠️ Safety Notes</h2>
      <div class="safety">
        ${experiment.safetyNotes}
      </div>
    </div>
  ` : ''}
</body>
</html>
  `;

  // Open in new window and trigger print
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    
    // Wait for content to load then trigger print
    printWindow.onload = () => {
      printWindow.print();
    };
  }
};

export const generateShareableLink = (experiment: Experiment): string => {
  // Encode experiment data to base64
  const data = {
    t: experiment.title,
    c: experiment.category,
    d: experiment.description,
    m: experiment.materials,
    s: experiment.steps,
    e: experiment.expectedResults,
    f: experiment.formulas,
    n: experiment.safetyNotes
  };
  
  const encoded = btoa(encodeURIComponent(JSON.stringify(data)));
  return `${window.location.origin}/shared/${encoded}`;
};

export const decodeSharedExperiment = (shareToken: string): Partial<Experiment> | null => {
  try {
    const decoded = JSON.parse(decodeURIComponent(atob(shareToken)));
    return {
      title: decoded.t,
      category: decoded.c,
      description: decoded.d,
      materials: decoded.m,
      steps: decoded.s,
      expectedResults: decoded.e,
      formulas: decoded.f,
      safetyNotes: decoded.n
    };
  } catch {
    return null;
  }
};
