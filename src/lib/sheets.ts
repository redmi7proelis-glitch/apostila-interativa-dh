import { StudentDbRecord } from './firebase';

/**
 * Searches Google Drive for a spreadsheet with the given name
 */
async function findSpreadsheetId(accessToken: string, name: string): Promise<string | null> {
  const query = encodeURIComponent(`name='${name}' and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false`);
  const url = `https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id,name)`;
  
  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (!res.ok) {
      throw new Error(`Drive search error: ${res.statusText}`);
    }
    
    const data = await res.json();
    if (data.files && data.files.length > 0) {
      return data.files[0].id;
    }
    return null;
  } catch (error) {
    console.error("Error seeking spreadsheet in Drive:", error);
    return null;
  }
}

/**
 * Creates a brand new Google Spreadsheet in the user's Drive
 */
async function createSpreadsheet(accessToken: string, title: string): Promise<string> {
  const url = 'https://sheets.googleapis.com/v4/spreadsheets';
  
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      properties: {
        title: title
      }
    })
  });
  
  if (!res.ok) {
    throw new Error(`Sheets creation error: ${res.statusText}`);
  }
  
  const data = await res.json();
  return data.spreadsheetId;
}

/**
 * Syncs the entire collection of student records securely into a Google Spreadsheet
 * Returns the URL of the synchronized spreadsheet
 */
export async function syncRecordsToGoogleSheets(accessToken: string, records: StudentDbRecord[]): Promise<string> {
  const sheetTitle = "Apostila DH - Controle de Alunos e Certificados";
  
  // 1. Locate or create the spreadsheet in user's Drive
  let spreadsheetId = await findSpreadsheetId(accessToken, sheetTitle);
  if (!spreadsheetId) {
    console.log("Spreadsheet not found in Drive. Creating a new one...");
    spreadsheetId = await createSpreadsheet(accessToken, sheetTitle);
  }
  
  // 2. Prepare headers and rows
  const headers = [
    "Nome do Aluno", 
    "Progresso Teórico (%)", 
    "Capítulos Concluídos (de 8)", 
    "Média dos Quizes (%)", 
    "Nota do Simulado (de 10)", 
    "Simulado Aprovado?", 
    "Certificado Emitido?", 
    "Código de Validação", 
    "Última Atualização"
  ];
  
  const rows = records.map(rec => [
    rec.name || 'Aluno Sem Nome',
    `${rec.overallProgress}%`,
    `${rec.completedChaptersCount} / 8`,
    `${rec.averageQuizScore}%`,
    rec.examScore !== null ? `${rec.examScore} / 10` : 'Não realizado',
    rec.passedExam ? 'Sim' : 'Não',
    rec.certificateIssued ? 'Sim' : 'Não',
    rec.validationCode,
    new Date(rec.updatedAt).toLocaleString('pt-BR')
  ]);
  
  const values = [headers, ...rows];
  
  // 3. Clear existing values to avoid trailing leftovers if records shrunk
  const clearUrl = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/A1:Z500:clear`;
  await fetch(clearUrl, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    }
  });

  // 4. Overwrite values starting from A1
  const updateUrl = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/A1:I${values.length}?valueInputOption=USER_ENTERED`;
  
  const updateRes = await fetch(updateUrl, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      range: `A1:I${values.length}`,
      majorDimension: 'ROWS',
      values: values
    })
  });
  
  if (!updateRes.ok) {
    throw new Error(`Failed to write rows: ${updateRes.statusText}`);
  }
  
  return `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`;
}
