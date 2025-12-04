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
    EditButton,
    ProfileInput,
    ProfileDetail, 
    Label, 
    Value,
} from '../../styles/SettingsProfileStyles'; 


const baseurl = import.meta.env.VITE_BASEURL;
const ADMIN_PROFILE_ROUTE = `${baseurl}/api/v1/admin/signin/profile`;
const ADMIN_UPDATE_ROUTE = `${baseurl}/api/v1/admin/signin/update`;

const AdminProfileSection = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null); 
    const [editMode, setEditMode] = useState(false);
    const [loading, setLoading] = useState(true);

    
    const fetchAdminProfile = useCallback(async (adminId) => {
        setLoading(true);
        try {
            const response = await axios.get(
                `${ADMIN_PROFILE_ROUTE}/${adminId}`
            );
            
            
            if (response.data.success && response.data.profile.usertype === 'admin') {
                setProfile(response.data.profile); 
            } else {
                 alert('Profile not found or not an admin user. Redirecting.');
                 navigate('/loging');
            }
        } catch (error) {
            console.error('Error fetching admin profile:', error);
            alert('Could not connect to profile server or fetch data.');
            navigate('/loging');
        } finally {
            setLoading(false);
        }
    }, [navigate]);

    
    useEffect(() => {
        
        const userInState = location.state?.user;
        let adminId = userInState?._id;

        if (adminId && userInState.usertype === 'admin') {
             
             setProfile(userInState);
             setLoading(false);
             return;
        }

        
        const sessionData = sessionStorage.getItem('sessionUser');
        if (sessionData) {
            try {
                const sessionUser = JSON.parse(sessionData);
                
                if (sessionUser._id && sessionUser.usertype === 'admin') {
                    adminId = sessionUser._id;
                    fetchAdminProfile(adminId);
                    return;
                }
            } catch (e) {
                console.error("Error parsing session data:", e);
                sessionStorage.removeItem('sessionUser'); 
            }
        }

       
        if (!adminId) {
            setLoading(false);
            alert('Admin data not found. Redirecting to login.'); 
            navigate('/loging');
        }
    }, [location.state, navigate, fetchAdminProfile]);

    
   
    const handleChange = (e) => {
        const { name, value } = e.target;
        setProfile(prevProfile => ({ 
            ...prevProfile, 
            [name]: name === 'age' ? Number(value) : value 
        }));
    };

   
    const handleSave = async () => {
        if (!profile || !profile._id) return;

        setLoading(true);
        const adminId = profile._id;

        try {
            
            const response = await axios.put(
                `${ADMIN_UPDATE_ROUTE}/${adminId}`,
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
                   
                    type={name === 'age' || name === 'mobile' ? 'number' : 'text'} 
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
                <Content><ProfileHeader>{loading ? 'Loading Admin Profile...' : 'Please log in as an Admin to view.'}</ProfileHeader></Content>
            </ProfileContainer>
        );
    }

    return (
        <ProfileContainer>
            <SidebarContainer>
                <Sidebar />
            </SidebarContainer>

            <Content>
                <ProfileHeader>Admin Profile Details</ProfileHeader>
                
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

export default AdminProfileSection;