import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar'; // Assuming you have a Sidebar component

import {
    ProfileContainer,
    SidebarContainer,
    Content,
    ProfileHeader,
    ProfileInfo, 
    EditButton,
    ProfileInput,
    ProfileDetail, 
    Label, 
    Value,
} from '../../styles/SettingsProfileStyles'; 

// Base URL for API calls
const baseurl = import.meta.env.VITE_BASEURL;

const TEACHER_PROFILE_ROUTE = `${baseurl}/api/v1/admin/signin/profile`;
const TEACHER_UPDATE_ROUTE = `${baseurl}/api/v1/admin/signin/update`;

const TeacherProfileSection = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null); 
    const [editMode, setEditMode] = useState(false);
    const [loading, setLoading] = useState(true);
    
    
    const fetchTeacherProfile = useCallback(async (teacherId) => {
        setLoading(true);
        try {
            const response = await axios.get(
                `${TEACHER_PROFILE_ROUTE}/${teacherId}`
            );
            
            if (response.data.success && response.data.profile.usertype === 'teachers') {
               
                setProfile(response.data.profile); 
            } else {
                 alert('Profile not found or not a teacher user. Redirecting.');
                 navigate('/loging');
            }
        } catch (error) {
            console.error('Error fetching teacher profile:', error);
            alert('Could not connect to profile server or fetch data.');
            navigate('/loging');
        } finally {
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
     
        const userInState = location.state?.user;
        let teacherId = userInState?._id;

        if (teacherId && userInState.usertype === 'teachers') {
             
             setProfile(userInState);
             setLoading(false);
             return;
        }

        
        const sessionData = sessionStorage.getItem('sessionUser');
        if (sessionData) {
            try {
                const sessionUser = JSON.parse(sessionData);
                
                if (sessionUser._id && sessionUser.usertype === 'teachers') {
                    teacherId = sessionUser._id;
                    
                    fetchTeacherProfile(teacherId);
                    return;
                }
            } catch (e) {
                console.error("Error parsing session data:", e);
                sessionStorage.removeItem('sessionUser'); 
            }
        }

        
        if (!teacherId) {
            setLoading(false);
            alert('Teacher data not found. Redirecting to login.'); 
            navigate('/loging');
        }
    }, [location.state, navigate, fetchTeacherProfile]);

    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setProfile(prevProfile => ({ ...prevProfile, [name]: value }));
    };

    const handleSave = async () => {
        if (!profile || !profile._id) return;

        setLoading(true);
        const teacherId = profile._id;

        try {
           
            const response = await axios.put(
                `${TEACHER_UPDATE_ROUTE}/${teacherId}`,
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
            <Label>{label} :</Label> 
            {editMode && isEditable ? (
                <ProfileInput
                    name={name}
                   
                    value={value !== undefined && value !== null ? String(value) : ''} 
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
                <Content><ProfileHeader>{loading ? 'Loading Teacher Profile...' : 'Please log in as a Teacher to view.'}</ProfileHeader></Content>
            </ProfileContainer>
        );
    }

    return (
        <ProfileContainer>
            <SidebarContainer>
                <Sidebar />
            </SidebarContainer>

            <Content>
                <ProfileHeader>Teacher Profile Details</ProfileHeader>
                
                <ProfileInfo> 
                  
                    {renderProfileField('Name', 'name', profile.name)}
                    {renderProfileField('Email (Non-editable)', 'email', profile.email, false)}
                    
                    {renderProfileField('Phone', 'mobile', profile.mobile)} 
                  
                    {profile.age !== undefined && renderProfileField('Age', 'age', profile.age)} 
                    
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

export default TeacherProfileSection;