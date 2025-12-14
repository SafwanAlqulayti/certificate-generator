'use client';
import { useState } from 'react';
import jsPDF from 'jspdf';

export default function Home() {
  const [name, setName] = useState('');
  const [course, setCourse] = useState('');
  const [date, setDate] = useState('');
  const [instructor, setInstructor] = useState('');

  const generatePDF = () => {
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'pt',
      format: 'a4',
    });

    // Add background (optional)
    doc.setFillColor(255, 255, 204);
    doc.rect(0, 0, 842, 595, 'F'); // A4 Landscape

    // Title
    doc.setFontSize(30);
    doc.text('Certificate of Completion', 421, 100, { align: 'center' });

    // Recipient
    doc.setFontSize(22);
    doc.text(`This is to certify that`, 421, 200, { align: 'center' });
    doc.setFontSize(28);
    doc.text(name || '________', 421, 250, { align: 'center' });

    // Course
    doc.setFontSize(22);
    doc.text(`has successfully completed the course`, 421, 300, { align: 'center' });
    doc.setFontSize(28);
    doc.text(course || '________', 421, 350, { align: 'center' });

    // Date & Instructor
    doc.setFontSize(18);
    doc.text(`Date: ${date || '________'}`, 150, 500);
    doc.text(`Instructor: ${instructor || '________'}`, 600, 500);

    doc.save(`${name || 'certificate'}.pdf`);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Certificate Generator</h1>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} /><br /><br />
      <input placeholder="Course" value={course} onChange={e => setCourse(e.target.value)} /><br /><br />
      <input placeholder="Date" value={date} onChange={e => setDate(e.target.value)} /><br /><br />
      <input placeholder="Instructor" value={instructor} onChange={e => setInstructor(e.target.value)} /><br /><br />
      <button onClick={generatePDF}>Generate Certificate</button>
    </div>
  );
}
