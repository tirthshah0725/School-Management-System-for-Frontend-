import React, { useState } from 'react';
import { AdminRegisterContainer, FormContainer, InputField, SubmitButton } from '../styles/AdminRegisterStyles';
import axios from 'axios'; 

const AdminRegister = () =>
{
    const [email,setEmail] = useState('');
    const [password,setpassword] = useState('')

    const handleRegister = () => {
    
        console.log('Admin Registered',{email,password})
    }
    return(
        <AdminRegisterContainer>
            <h2>Admin Register</h2>
            <FormContainer>
                <InputField 
                type='email'
                placeholder='Enetr a Email Id'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                />
                <InputField 
                type='password'
                placeholder='Enter a Password'
                value={password}
                onChange={(e) => setpassword(e.target.value)}
                required
                />
                <SubmitButton type='button' onClick={handleRegister}>Register</SubmitButton>
            </FormContainer>
        </AdminRegisterContainer>
    )
}

export default AdminRegister;