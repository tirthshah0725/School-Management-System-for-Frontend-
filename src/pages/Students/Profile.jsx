import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar'; 

import {
    ProfileContainer,
    SidebarContainer,
    Content,
    ProfileHeader,
    ProfileInfo,
    ProfileDetail,
    Label,
    Value,
    EditButton,
    ProfileInput, 
} from '../../styles/SettingsProfileStyles'; 


const ProfileSection = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null); 
    const [editMode, setEditMode] = useState(false);
    const [loading, setLoading] = useState(true);

    const baseurl = import.meta.env.VITE_BASEURL;
    
    
    const fetchStudentProfile = useCallback(async (studentId) => {
        setLoading(true);
        try {
          
            const response = await axios.get(
                `${baseurl}/api/v1/admin/signin/profile/${studentId}`
            );
            
            if (response.data.success) {
                setProfile(response.data.profile); 
            } else {
                 
                 alert('Failed to fetch profile: ' + (response.data.message || 'Unknown error'));
                 navigate('/loging');
            }
        } catch (error) {
            console.error('Error fetching student profile:', error);
            alert('Network error. Could not connect to profile server.');
            navigate('/loging');
        } finally {
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
        
        const userInState = location.state?.user;
        let studentId = userInState?._id;

        if (studentId) {
            
             setProfile(userInState);
             setLoading(false);
             return;
        }

       
        const sessionData = sessionStorage.getItem('sessionUser');
        if (sessionData) {
            try {
                const sessionUser = JSON.parse(sessionData);
                studentId = sessionUser._id;
                
                if (studentId) {

                    fetchStudentProfile(studentId);
                    return;
                }
            } catch (e) {
                console.error("Error parsing session data:", e);
                sessionStorage.removeItem('sessionUser'); 
            }
        }

        
        if (!studentId) {
            setLoading(false);
            
            alert('User data not found. Redirecting to login.'); 
            navigate('/loging');
        }
    }, [location.state, navigate, fetchStudentProfile]);

    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setProfile({ ...profile, [name]: value });
    };

    const handleSave = async () => {
        if (!profile || !profile._id) return;

        setLoading(true);
        const studentId = profile._id;

        try {
            const response = await axios.put(
                `${baseurl}/api/v1/admin/signin/update/${studentId}`,
                profile
            );

            console.log('Updated Successfully:', response.data);
            alert('Profile Updated Successfully!');
            setEditMode(false);
            
            
            setProfile(response.data.updated); 

        } catch (err) {
            console.error('Error updating profile:', err.response?.data || err.message);
            alert('Failed to Update Profile!');
        } finally {
            setLoading(false);
        }
    };

    
    const renderProfileField = (label, name, value, isEditable = true) => (
        <ProfileDetail key={name}>
            <Label>{label}:</Label>
            {editMode && isEditable ? (
                <ProfileInput
                    name={name}
                    value={name === 'age' ? (value !== undefined && value !== null ? String(value) : '') : (value || '')} 
                    onChange={handleChange}
                    disabled={!isEditable}
                    type={name === 'age' ? 'number' : 'text'}
                />
            ) : (
                <Value>{value !== undefined && value !== null ? value : 'N/A'}</Value> 
            )}
        </ProfileDetail>
    );

    if (loading || !profile) {
        return (
            <ProfileContainer>
                <SidebarContainer><Sidebar /></SidebarContainer>
                <Content><ProfileHeader>{loading ? 'Loading Profile...' : 'Please Log In to view.'}</ProfileHeader></Content>
            </ProfileContainer>
        );
    }

    return (
        <ProfileContainer>
            <SidebarContainer>
                <Sidebar />
            </SidebarContainer>

            <Content>
                <ProfileHeader>My Profile</ProfileHeader>
                <ProfileInfo>
                   
                    {renderProfileField('Name', 'name', profile.name)}
                    {renderProfileField('Email (Non-editable)', 'email', profile.email, false)}
                    {renderProfileField('Phone', 'mobile', profile.mobile)} 
                    {renderProfileField('Age', 'age', profile.age)} 
                </ProfileInfo>

                {editMode ? (
                    <EditButton onClick={handleSave} disabled={loading}>
                        {loading ? 'Saving...' : 'Save Changes'}
                    </EditButton>
                ) : (
                    <EditButton onClick={() => setEditMode(true)} disabled={loading}>
                        Edit Profile
                    </EditButton>
                )}
            </Content>
        </ProfileContainer>
    );
};

export default ProfileSection;