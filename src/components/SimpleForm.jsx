import { useState } from 'react';

export default function SimpleForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    userType: '',
    school: '',
    company: '',
  });

  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  function validateForm() {
    const newErrors = {};
    if(!form.name) newErrors.name = 'Name is required';
    if(!form.email) newErrors.email = 'Email is required';
    else if (!form.email.includes('@')) newErrors.email = 'Email must include @';
    if(!form.userType) newErrors.userType = 'Select a user type';
    if(form.userType === 'student' && !form.school) {
        newErrors.school = 'School is required';    
    }
    if (form.userType === 'professional' && !form.company) {
        newErrors.company = 'Company is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit() {
    const isValid = validateForm();
    if (!isValid)return;
    setSubmittedData(form);
  }

  return (
    <>
        <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
        <label>
            Name
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            {errors.name && <p className="error">{errors.name}</p>}
        </label>
        <label>
            Email
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            {errors.email && <p className="error">{errors.email}</p>}
        </label>
        <label>
            User Type
            <select name="userType" value={form.userType} onChange={(e) => setForm({ ...form, userType: e.target.value })}>
                <option value="">Select one</option>
                <option value="student">Student</option>
                <option value="professional">Professional</option>
            </select>
                {errors.userType && <p className="error">{errors.userType}</p>}
        </label>
        {form.userType === 'student' && (
            <label>
                School
                <input value={form.school} onChange={(e) => setForm({ ...form, school: e.target.value })} />
                {errors.school && <p className="error">{errors.school}</p>}
            </label>
        )}
        {form.userType === 'professional' && (
            <label>
                Company
                <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                {errors.company && <p className="error">{errors.company}</p>}
            </label>
        )}
                <button type="submit">Submit</button>
    </form>
    <div className="preview">
        <h3>Preview</h3>
       {/* <pre>{JSON.stringify(submittedData ?? form, null, 2)}</pre> */}
                 <pre>{JSON.stringify(submittedData ?? form, null, 2)}</pre>
    </div>
    </>
  );
}