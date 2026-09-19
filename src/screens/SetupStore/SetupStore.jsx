import { Box, Button, CircularProgress, MenuItem, Select, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import PersonIcon from '@mui/icons-material/Person';
import GroupIcon from '@mui/icons-material/Group';
import { useSnackbar } from '../../contexts/SnackBarContext';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LocationPicker from '../../components/LocationPicker/LocationPicker';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '../../routes';
import axiosClient from '../../axios-client';
import DoneIcon from '@mui/icons-material/Done';
import './setup-store.scss';

const selectSx = {
    width: '100%',
    borderRadius: '12px',
    background: 'var(--bt-paper)',
    '& .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--bt-line)' },
    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--bt-plum)' },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--bt-plum)' },
};

const primaryButtonSx = {
    background: 'var(--bt-plum)',
    borderRadius: '12px',
    padding: '12px 26px',
    fontWeight: 600,
    textTransform: 'none',
    fontSize: '15px',
    boxShadow: 'none',
    '&:hover': { background: '#3c2337', boxShadow: 'none' },
    '&.Mui-disabled': { background: 'var(--bt-plum-soft)', color: 'var(--bt-ink-soft)' },
};

function SetupStore() {
    const location = useLocation();
    const navigate = useNavigate();
    const userId = location.state?.userId;
    useEffect(() => {
        if (!userId) {
        navigate(ROUTES.loginSignup); 
        }
    }, [userId, navigate]);
    const { showSnackbar } = useSnackbar();
    const [step,setStep] = useState(1);
    const [loading,setLoading] = useState(false);
    const [showPopup,setShowPopup] = useState(false);
    const [error, setError] = useState("");
    const [form, setForm] = useState({
        title: "",
        type:'',
        account_type:'',
        team_size:'',
        address: "",
        lat:"",
        lng:"",
        user_id:userId,
    });
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };
    const validateStep = () => {
        switch (step) {
          case 1:
            return form.title.trim() !== "";
          case 2:
            return form.type.trim() !== "";
          case 3:
            return form.account_type.trim() !== "";
          case 4:
            if (form.account_type === "team") {
              return form.team_size.trim() !== "";
            }
            if (form.account_type === "independent") {
              return form.team_size.trim() !== "";
            }
            return true;
          case 5:
            return form.address.trim() !== "";
          default:
            return true;
        }
    };
    useEffect(() => {
        if(error){
            showSnackbar(error,'error');
        }
    }, [error])
    const handleContinue = () => {
        setError("");
        if (step === 5) {
            handleFormSubmit();
        } else {
            if (!validateStep()) {
                setError("Please fill in all required fields before continuing.");
                return;
            }

            setError("");

            if (step === 3 && form.account_type === "independent") {
                setStep(5);
                return;
            }

            setStep(step + 1);
        }
    };
    const handleFormSubmit = async () => {
        setLoading(true);
        try {
            const payload = {
                title:form.title,
                address:form.address,
                lat:form.lat,
                lng:form.lng,
                user_id:form.user_id,
                type:form.type,
                account_type:form.account_type,
                team_size:form.team_size,
            };
            const { data } = await axiosClient.post("/addStores", payload);
            if(data.success) {
                setShowPopup(true);
            }
        } catch (error) {
            console.error('error adding store: ', error);
        } finally {
            setLoading(false);
        }
    }

    // Step sequence differs for independents (they skip the team-size step),
    // so the progress indicator reflects only the steps actually in play.
    const stepSequence = form.account_type === 'independent' ? [1, 2, 3, 5] : [1, 2, 3, 4, 5];
    const currentPosition = stepSequence.indexOf(step) + 1;
    const totalSteps = stepSequence.length;

  return (
    <Box className='bt-setup'>
        {showPopup && (
            <Box className="bt-setup-success">
                <Box className="bt-setup-success__card">
                    <Box className="bt-setup-success__icon">
                        <DoneIcon />
                    </Box>
                    <Typography variant='h2' className="bt-setup-success__title">Your business is set up</Typography>
                    <Typography variant='body1' className="bt-setup-success__subtitle">You're ready to start taking bookings.</Typography>
                    <Link to={ROUTES.adminDashboard}>
                        <Button variant="contained" sx={primaryButtonSx}>
                            Done
                        </Button>
                    </Link>
                </Box>
            </Box>
        )}
        <Box className="bt-setup__shell">
            <Box className="bt-setup__topbar">
                <button
                    className="bt-setup__back"
                    onClick={() => setStep(step > 1 ? (form.account_type === "independent" && step === 5) ? step - 2 : step - 1 : step)}
                    aria-label="Go back"
                >
                    <ArrowBackIcon fontSize="small" />
                </button>
                <Button
                    variant="contained"
                    onClick={handleContinue}
                    disabled={loading}
                    sx={primaryButtonSx}
                >
                    Continue
                    {loading && <CircularProgress size="18px" sx={{ ml: 1.2, color: 'inherit' }} />}
                </Button>
            </Box>

            <Box className="bt-setup__progress">
                <Box className="bt-setup__progress-track">
                    <Box
                        className="bt-setup__progress-fill"
                        style={{ width: `${(currentPosition / totalSteps) * 100}%` }}
                    />
                </Box>
                <span className="bt-setup__progress-label">Step {currentPosition} of {totalSteps}</span>
            </Box>

            <Box className="bt-setup__content">
                {
                    step === 1 ? (
                        <Box className="bt-setup-panel">
                            <span className="bt-setup-panel__eyebrow">Account Setup</span>
                            <h1 className="bt-setup-panel__title">What's your <span>business name?</span></h1>
                            <p className="bt-setup-panel__subtitle">This is the brand name your clients will see</p>
                            <Box className="bt-setup-field">
                                <label htmlFor="business_name">Business Name</label>
                                <input type="text" id="business_name" name="title" value={form.title} onChange={handleChange} placeholder="e.g. Willow & Rose Studio" />
                            </Box>
                        </Box>
                    ) : step === 2 ? (
                        <Box className="bt-setup-panel">
                            <span className="bt-setup-panel__eyebrow">Account Setup</span>
                            <h1 className="bt-setup-panel__title">Select your <span>business type</span></h1>
                            <p className="bt-setup-panel__subtitle">Choose your service type</p>
                            <Box className="bt-setup-field">
                                <label htmlFor="business_type">Business Type</label>
                                <Select sx={selectSx} name='type' id='business_type' onChange={handleChange} value={form.type} displayEmpty>
                                    <MenuItem value="" disabled>Select a type</MenuItem>
                                    <MenuItem value="Hair Saloon">Hair Saloon</MenuItem>
                                    <MenuItem value="Massage">Massage</MenuItem>
                                    <MenuItem value="Face Facial">Face Facial</MenuItem>
                                    <MenuItem value="Barber">Barber</MenuItem>
                                    <MenuItem value="Beauty Saloon">Beauty Saloon</MenuItem>
                                </Select>
                            </Box>
                        </Box>
                    ) : step === 3 ? (
                        <Box className="bt-setup-panel">
                            <span className="bt-setup-panel__eyebrow">Account Setup</span>
                            <h1 className="bt-setup-panel__title">Select <span>account type</span></h1>
                            <p className="bt-setup-panel__subtitle">This will help us set up your account correctly</p>
                            <Box className="bt-setup-options">
                                <Box className={`bt-setup-option ${form.account_type === 'independent' ? 'active' : ''}`}>
                                    <label htmlFor="account_type1">
                                        <span className="bt-setup-option__icon">
                                            <PersonIcon />
                                        </span>
                                        <span className="bt-setup-option__label">I'm an independent</span>
                                    </label>
                                    <input type="radio" id="account_type1" name="account_type" value="independent" onChange={handleChange} />
                                </Box>
                                <Box className={`bt-setup-option ${form.account_type === 'team' ? 'active' : ''}`}>
                                    <label htmlFor="account_type2">
                                        <span className="bt-setup-option__icon">
                                            <GroupIcon />
                                        </span>
                                        <span className="bt-setup-option__label">I have team</span>
                                    </label>
                                    <input type="radio" id="account_type2" name="account_type" value="team" onChange={handleChange} />
                                </Box>
                            </Box>
                        </Box>
                    ) : step === 4 && form.account_type === 'team' ? (
                        <Box className="bt-setup-panel">
                            <span className="bt-setup-panel__eyebrow">Account Setup</span>
                            <h1 className="bt-setup-panel__title">What's your <span>team size</span></h1>
                            <Box className="bt-setup-options bt-setup-options--compact">
                                <Box className={`bt-setup-option bt-setup-option--pill ${form.team_size === '2-5 people' ? 'active' : ''}`}>
                                    <label htmlFor="team_size1">
                                        <span className="bt-setup-option__label">2-5 people</span>
                                    </label>
                                    <input type="radio" id="team_size1" name="team_size" value="2-5 people" onChange={handleChange} />
                                </Box>
                                <Box className={`bt-setup-option bt-setup-option--pill ${form.team_size === '6-10 people' ? 'active' : ''}`}>
                                    <label htmlFor="team_size2">
                                        <span className="bt-setup-option__label">6-10 people</span>
                                    </label>
                                    <input type="radio" id="team_size2" name="team_size" value="6-10 people" onChange={handleChange} />
                                </Box>
                                <Box className={`bt-setup-option bt-setup-option--pill ${form.team_size === '11+ people' ? 'active' : ''}`}>
                                    <label htmlFor="team_size3">
                                        <span className="bt-setup-option__label">11+ people</span>
                                    </label>
                                    <input type="radio" id="team_size3" name="team_size" value="11+ people" onChange={handleChange} />
                                </Box>
                            </Box>
                        </Box>
                    ) : step === 5 ? (
                        <Box className="bt-setup-panel bt-setup-panel--wide">
                            <span className="bt-setup-panel__eyebrow">Account Setup</span>
                            <h1 className="bt-setup-panel__title">Set your venue's <span>physical location</span></h1>
                            <p className="bt-setup-panel__subtitle">Add your primary business location so your clients can easily find you</p>
                            <Box className="bt-setup-map">
                                {typeof window !== "undefined" ? (
                                <LocationPicker
                                    initialPosition={{ lat: form.lat ?? 48.8584, lng: form.lng ?? 2.2945 }}
                                    onChange={(pos) => {
                                        setForm(prev => ({
                                        ...prev,
                                        lat: pos.lat,
                                        lng: pos.lng,
                                        address: pos.address,
                                        }));
                                    }}
                                />
                                ) : (
                                <div>Loading...</div>
                                )}
                            </Box>
                        </Box>
                    ) : ''
                }
            </Box>
        </Box>
    </Box>
  )
}

export default SetupStore