import React , { useState} from 'react';

function Simpform(){
  const [formData,setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  }); 

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    
    if(!formData.name.trim()){
      newErrors.name = 'Name is required';
    }

    if(!formData.email){
      newErrors.email = 'email is required';
    }
    else if(!/\S+@\S+\.\S+/.test(formData.email)){
      newErrors.email = 'Email is invalid';
    }

    if(!formData.phone){
      newErrors.phone = 'phone is required';
    }
    else if(!/^\d{10}$/.test(formData.phone)){
      newErrors.phone = 'Phone  number must be 10 digits';
    }

    if(!formData.password){
      newErrors.password = 'password is required';
    }
    else if((formData.password.length<6)){
      newErrors.password = 'Password must be atleast 6 characters';
    }

    if(formData.password!== formData.confirmPassword){
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
      setFormData({...formData, [e.target.name]: e.target.value});
    };
    const handleSubmit = (e) => {
      e.preventDefault();
      if(validate()){
        alert('Form submitted successfully');
        console.log('form dat:',formData);

        setFormData({
          name: '',
          email: '',
          phone: '',
          password: '',
          confirmPassword: '',
        });
        setErrors({});
      }
    
    };

    return(
      <form onSubmit={handleSubmit} style={{maxWidth: '400px',margin: 'auto'}}>
        <h2>Registration form</h2>

        <input type='text'
        name='name'
        placeholder='name'
        value={formData.name}
        onChange={handleChange}
        style={{ display: 'block', width: '100%',marginBottom: '10px'}}
        />
        {errors.name && <p style={{color: 'red'}}>{errors.name}</p>}

        
        <input type='email'
        name='email'
        placeholder='email'
        value={formData.email}
        onChange={handleChange}
        style={{ display: 'block', width: '100%',marginBottom: '10px' }}
        />
        {errors.email && <p style={{color: 'red'}}>{errors.email}</p>}

        <input type='text'
        name='phone'
        placeholder='phone'
        value={formData.phone}
        onChange={handleChange}
        style={{ display: 'block', width: '100%',marginBottom: '10px' }}
        />
        {errors.phone && <p style={{color: 'red'}}>{errors.phone}</p>}

        <input type='password'
        name='password'
        placeholder='password'
        value={formData.password}
        onChange={handleChange}
        style={{ display: 'block', width: '100%',marginBottom: '10px' }}
        />
        {errors.password && <p style={{color: 'red'}}>{errors.password}</p>}

        <input type='password'
        name='confirmPassword'
        placeholder='confirmpassword'
        value={formData.confirmPassword}
        onChange={handleChange}
        style={{ display: 'block', width: '100%',marginBottom: '10px' }}
        />
        {errors.confirmPassword && <p style={{color: 'red'}}>{errors.confirmPassword}</p>}

        <button type='submit' style={{marginTop: '10px'}}>Register</button>
      </form>
    );
}

export default Simpform;