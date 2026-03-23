// backend/server.js
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');
const multer = require('multer');
const XLSX = require('xlsx');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// CORS configuration
const corsOptions = {
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
  credentials: true
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));
app.use(express.json());

// Multer for file upload (in memory)
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Environment variables
const {
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  SUPABASE_SERVICE_ROLE_KEY
} = process.env;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error('❌ Missing SUPABASE_URL or SUPABASE_ANON_KEY');
  process.exit(1);
}

// Regular client (for safe reads)
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Admin client (for user & data management)
let supabaseAdmin = null;
if (SUPABASE_SERVICE_ROLE_KEY) {
  supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
  console.log('✅ Service role key loaded');
} else {
  console.warn('⚠️ SUPABASE_SERVICE_ROLE_KEY missing - admin features disabled');
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server running',
    hasServiceKey: !!supabaseAdmin
  });
});

// ========================
// LECTURERS
// ========================
app.get('/api/lecturers', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('lecturers')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    console.error('Fetch lecturers error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/create-lecturer', async (req, res) => {
  if (!supabaseAdmin) return res.status(500).json({ success: false, message: 'Missing service key' });

  const { email, password, full_name, department, phone } = req.body;
  if (!email || !password || !full_name) {
    return res.status(400).json({ success: false, message: 'Email, password and name required' });
  }

  try {
    const { data: authUser, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true
    });
    if (authError) throw authError;

    const { error: insertError } = await supabaseAdmin
      .from('lecturers')
      .insert({
        id: authUser.user.id,
        email,
        full_name,
        department: department || null,
        phone: phone || null
      });

    if (insertError) throw insertError;
    res.json({ success: true, message: 'Lecturer created successfully!' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.put('/api/update-lecturer/:id', async (req, res) => {
  if (!supabaseAdmin) return res.status(500).json({ success: false, message: 'Missing service key' });

  const { id } = req.params;
  const { full_name, email, department, phone } = req.body;

  try {
    const { error } = await supabaseAdmin
      .from('lecturers')
      .update({ full_name, email, department, phone })
      .eq('id', id);

    if (error) throw error;
    res.json({ success: true, message: 'Lecturer updated' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.delete('/api/delete-lecturer/:id', async (req, res) => {
  if (!supabaseAdmin) return res.status(500).json({ success: false, message: 'Missing service key' });

  const { id } = req.params;

  try {
    await supabaseAdmin.from('lecturers').delete().eq('id', id);
    await supabaseAdmin.auth.admin.deleteUser(id);
    res.json({ success: true, message: 'Lecturer deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ========================
// STUDENTS
// ========================
app.get('/api/students', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('students')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    console.error('Fetch students error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/create-student', async (req, res) => {
  if (!supabaseAdmin) return res.status(500).json({ success: false, message: 'Missing service key' });

  const { email, password, full_name, department, phone } = req.body;
  if (!email || !password || !full_name) {
    return res.status(400).json({ success: false, message: 'Email, password and name required' });
  }

  try {
    const { data: authUser, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true
    });
    if (authError) throw authError;

    const { error: insertError } = await supabaseAdmin
      .from('students')
      .insert({
        id: authUser.user.id,
        email,
        full_name,
        department: department || null,
        phone: phone || null
      });

    if (insertError) throw insertError;
    res.json({ success: true, message: 'Student created successfully!' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.put('/api/update-student/:id', async (req, res) => {
  if (!supabaseAdmin) return res.status(500).json({ success: false, message: 'Missing service key' });

  const { id } = req.params;
  const { full_name, email, department, phone } = req.body;

  try {
    const { error } = await supabaseAdmin
      .from('students')
      .update({ full_name, email, department, phone })
      .eq('id', id);

    if (error) throw error;
    res.json({ success: true, message: 'Student updated' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.delete('/api/delete-student/:id', async (req, res) => {
  if (!supabaseAdmin) return res.status(500).json({ success: false, message: 'Missing service key' });

  const { id } = req.params;

  try {
    await supabaseAdmin.from('students').delete().eq('id', id);
    await supabaseAdmin.auth.admin.deleteUser(id);
    res.json({ success: true, message: 'Student deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ========================
// QUIZZES
// ========================
app.get('/api/quizzes', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('quizzes')
      .select('id, title, description, created_by, created_at')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/create-quiz', async (req, res) => {
  if (!supabaseAdmin) return res.status(500).json({ success: false, message: 'Missing service key' });

  const { title, description, created_by } = req.body;
  if (!title || !created_by) {
    return res.status(400).json({ success: false, message: 'Title and created_by required' });
  }

  try {
    const { data, error } = await supabaseAdmin
      .from('quizzes')
      .insert({ title, description, created_by })
      .select();

    if (error) throw error;
    res.json({ success: true, message: 'Quiz created', data: data[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.put('/api/update-quiz/:id', async (req, res) => {
  if (!supabaseAdmin) return res.status(500).json({ success: false, message: 'Missing service key' });

  const { id } = req.params;
  const { title, description } = req.body;

  try {
    const { error } = await supabaseAdmin
      .from('quizzes')
      .update({ title, description, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) throw error;
    res.json({ success: true, message: 'Quiz updated' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.delete('/api/delete-quiz/:id', async (req, res) => {
  if (!supabaseAdmin) return res.status(500).json({ success: false, message: 'Missing service key' });

  const { id } = req.params;

  try {
    const { error } = await supabaseAdmin
      .from('quizzes')
      .delete()
      .eq('id', id);

    if (error) throw error;
    res.json({ success: true, message: 'Quiz and its questions deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET questions for a quiz (or all)
app.get('/api/questions', async (req, res) => {
  const { quiz_id } = req.query;

  try {
    let query = supabase.from('questions').select('*').order('order_num');
    if (quiz_id) {
      query = query.eq('quiz_id', quiz_id);
    }

    const { data, error } = await query;

    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// UPLOAD Excel questions
app.post('/api/upload-quiz-questions/:quiz_id', upload.single('excelFile'), async (req, res) => {
  if (!supabaseAdmin) return res.status(500).json({ success: false, message: 'Missing service key' });

  const { quiz_id } = req.params;
  const file = req.file;

  if (!file) {
    return res.status(400).json({ success: false, message: 'Excel file required' });
  }

  try {
    const workbook = XLSX.read(file.buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(worksheet);

    const questionsToInsert = rows.map((row, index) => ({
      quiz_id,
      question_text: row.question_text || row.question || row.Question,
      options: row.options ? JSON.stringify(row.options.split(',').map(o => o.trim())) : JSON.stringify([]),
      correct_answer: row.correct_answer || row.answer || row.Answer,
      question_type: row.question_type || 'mcq',
      order_num: index + 1
    }));

    const { error } = await supabaseAdmin
      .from('questions')
      .insert(questionsToInsert);

    if (error) throw error;

    res.json({ success: true, message: `${rows.length} questions uploaded successfully` });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ success: false, message: error.message || 'Upload failed' });
  }
});

// ========================
// RESULTS
// ========================
// SAVE student result
app.post('/api/save-result', async (req, res) => {
  if (!supabaseAdmin) return res.status(500).json({ success: false, message: 'Missing service key' });

  const { student_id, quiz_id, score, total_questions } = req.body;

  if (!student_id || !quiz_id || score === undefined || !total_questions) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  try {
    const { error } = await supabaseAdmin
      .from('results')
      .insert({
        student_id,
        quiz_id,
        score,
        total_questions
      });

    if (error) throw error;
    res.json({ success: true, message: 'Result saved' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// CHECK if student already took this quiz
app.get('/api/check-quiz-attempt/:student_id/:quiz_id', async (req, res) => {
  const { student_id, quiz_id } = req.params;

  try {
    const { data, error } = await supabase
      .from('results')
      .select('id')
      .eq('student_id', student_id)
      .eq('quiz_id', quiz_id)
      .limit(1);

    if (error) throw error;

    res.json({ success: true, hasAttempted: data.length > 0 });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET all results for admin
// GET all results for admin (manual join)
app.get('/api/all-results', async (req, res) => {
  try {
    // Step 1: Fetch results with quiz info
    const { data: resultsData, error: resultsError } = await supabase
      .from('results')
      .select(`
        id,
        score,
        total_questions,
        percentage,
        completed_at,
        student_id,
        quiz_id,
        quizzes (id, title, created_by)
      `)
      .order('completed_at', { ascending: false });

    if (resultsError) throw resultsError;

    if (resultsData.length === 0) {
      return res.json({ success: true, data: [] });
    }

    // Step 2: Get unique student_ids
    const studentIds = [...new Set(resultsData.map(r => r.student_id))];

    // Step 3: Fetch student details from 'students' table
    const { data: studentsData, error: studentsError } = await supabase
      .from('students')
      .select('id, full_name, email')
      .in('id', studentIds);

    if (studentsError) throw studentsError;

    // Create lookup map
    const studentMap = {};
    studentsData.forEach(s => {
      studentMap[s.id] = {
        full_name: s.full_name || 'Unknown Student',
        email: s.email || 'No email'
      };
    });

    // Step 4: Format final data
    const formatted = resultsData.map(r => ({
      id: r.id,
      score: r.score,
      total_questions: r.total_questions,
      percentage: r.percentage,
      completed_at: r.completed_at,
      quiz_title: r.quizzes?.title || 'Unknown Quiz',
      created_by: r.quizzes?.created_by,
      student_name: studentMap[r.student_id]?.full_name || 'Unknown Student',
      student_email: studentMap[r.student_id]?.email || 'No email'
    }));

    res.json({ success: true, data: formatted });
  } catch (error) {
    console.error('Fetch all results error:', error);
    res.status(500).json({ success: false, message: error.message || 'Failed to fetch results' });
  }
});

// GET results for a student
app.get('/api/student-results/:student_id', async (req, res) => {
  const { student_id } = req.params;

  try {
    const { data, error } = await supabase
      .from('results')
      .select('*, quizzes(title, description)')
      .eq('student_id', student_id)
      .order('completed_at', { ascending: false });

    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});