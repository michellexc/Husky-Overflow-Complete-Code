import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SafeDatabaseUser } from '@fake-stack-overflow/shared/types/user';
import {
  getUserByUsername,
  deleteUser,
  resetPassword,
  updateBiography,
  updatePetName,
  updatePetPicture,
  addAccessoryToPet,
  removeAccessoryFromPet,
  updateSignature,
} from '../services/userService';
import useUserContext from './useUserContext';

/**
 * A custom hook to encapsulate all logic/state for the ProfileSettings component.
 */
const useProfileSettings = () => {
  const { username } = useParams<{ username: string }>();
  const navigate = useNavigate();
  const { user: currentUser } = useUserContext();

  // Local state
  const [userData, setUserData] = useState<SafeDatabaseUser | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [editBioMode, setEditBioMode] = useState(false);
  const [newBio, setNewBio] = useState('');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // For delete-user confirmation modal
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  const [showPassword, setShowPassword] = useState(false);

  const canEditProfile =
    currentUser.username && userData?.username ? currentUser.username === userData.username : false;

  // For Pet Editing/Shop
  const [newPetName, setNewPetName] = useState('');
  const [editPetMode, setEditPetMode] = useState(false);
  const [newPetPicture, setNewPetPicture] = useState('');
  const [selectedAccessory, setSelectedAccessory] = useState('');

  // For signature editing
  const [editSignatureMode, setEditSignatureMode] = useState(false);
  const [newSignatureText, setNewSignatureText] = useState('');
  const [newSignatureImage, setNewSignatureImage] = useState('');
  const [showPresetOptions, setShowPresetOptions] = useState(false);

  useEffect(() => {
    if (!username) return;

    const fetchUserData = async () => {
      try {
        setLoading(true);
        const data = await getUserByUsername(username);
        setUserData(data);
      } catch (error) {
        setErrorMessage('Error fetching user profile');
        setUserData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [username]);

  /**
   * Toggles the visibility of the password fields.
   */
  const togglePasswordVisibility = () => {
    setShowPassword(prevState => !prevState);
  };

  /**
   * Validate the password fields before attempting to reset.
   */
  const validatePasswords = () => {
    if (newPassword.trim() === '' || confirmNewPassword.trim() === '') {
      setErrorMessage('Please enter and confirm your new password.');
      return false;
    }
    if (newPassword !== confirmNewPassword) {
      setErrorMessage('Passwords do not match.');
      return false;
    }
    return true;
  };

  /**
   * Handler for resetting the password
   */
  const handleResetPassword = async () => {
    if (!username) return;
    if (!validatePasswords()) {
      return;
    }
    try {
      await resetPassword(username, newPassword);
      setSuccessMessage('Password reset successful!');
      setErrorMessage(null);
      setNewPassword('');
      setConfirmNewPassword('');
    } catch (error) {
      setErrorMessage('Failed to reset password.');
      setSuccessMessage(null);
    }
  };

  /**
   * Handler for updating the biography
   */
  const handleUpdateBiography = async () => {
    if (!username) return;
    try {
      // Await the async call to update the biography
      const updatedUser = await updateBiography(username, newBio);

      // Ensure state updates occur sequentially after the API call completes
      await new Promise(resolve => {
        setUserData(updatedUser); // Update the user data
        setEditBioMode(false); // Exit edit mode
        resolve(null); // Resolve the promise
      });

      setSuccessMessage('Biography updated!');
      setErrorMessage(null);
    } catch (error) {
      setErrorMessage('Failed to update biography.');
      setSuccessMessage(null);
    }
  };

  /**
   * Handler for deleting the user (triggers confirmation modal)
   */
  const handleDeleteUser = () => {
    if (!username) return;
    setShowConfirmation(true);
    setPendingAction(() => async () => {
      try {
        await deleteUser(username);
        setSuccessMessage(`User "${username}" deleted successfully.`);
        setErrorMessage(null);
        navigate('/');
      } catch (error) {
        setErrorMessage('Failed to delete user.');
        setSuccessMessage(null);
      } finally {
        setShowConfirmation(false);
      }
    });
  };

  /**
   * Handler for updating the pet's name
   */
  const handleUpdatePetName = async () => {
    if (!username) return;
    try {
      // Await the async call to update the pet name
      const updatedUser = await updatePetName(username, newPetName);

      // Ensure state updates occur sequentially after the API call completes
      await new Promise(resolve => {
        setUserData(updatedUser); // Update the user data
        setEditPetMode(false); // Exit edit mode
        resolve(null); // Resolve the promise
      });

      setSuccessMessage('Pet name updated!');
      setErrorMessage(null);
    } catch (error) {
      setErrorMessage('Failed to update pet name.');
      setSuccessMessage(null);
    }
  };

  /**
   * Handler for updating the pet's picture
   */
  const handleUpdatePetPicture = async (picture: string) => {
    if (!username) return;
    try {
      // Await the async call to update the pet picture
      const updatedUser = await updatePetPicture(username, picture);

      // Ensure state updates occur sequentially after the API call completes
      await new Promise(resolve => {
        setUserData(updatedUser); // Update the user data
        setNewPetPicture(picture); // Update the newPetPicture state
        resolve(null); // Resolve the promise
      });

      setSuccessMessage('Pet picture updated!');
      setErrorMessage(null);
    } catch (error) {
      setErrorMessage('Failed to update pet picture.');
      setSuccessMessage(null);
    }
  };

  /**
   * Handler for adding an accessory to a pet
   */
  const handleAddPetAccessory = async (accessory: string) => {
    if (!username) return;
    try {
      if (userData && userData.coins && userData.coins > 4) {
        // Await the async call to update the pet accessories
        const updatedUser = await addAccessoryToPet(username, accessory);

        // Ensure state updates occur sequentially after the API call completes
        await new Promise(resolve => {
          setUserData(updatedUser); // Update the user data
          setSelectedAccessory(accessory);
          resolve(null); // Resolve the promise
        });
        setSuccessMessage('Pet accessory added!');
        setErrorMessage(null);
      } else {
        setErrorMessage('Insuffiicient balance');
      }
    } catch (error) {
      setErrorMessage('Failed to add pet accessory.');
      setSuccessMessage(null);
    }
  };

  /**
   * Handler for adding an accessory to a pet
   */
  const handleRemovePetAccessory = async (accessory: string) => {
    if (!username) return;
    try {
      // Await the async call to update the pet accessories
      const updatedUser = await removeAccessoryFromPet(username, accessory);

      // Ensure state updates occur sequentially after the API call completes
      await new Promise(resolve => {
        setUserData(updatedUser); // Update the user data
        setSelectedAccessory(accessory);
        resolve(null); // Resolve the promise
      });

      setSuccessMessage('Pet accessory removed!');
      setErrorMessage(null);
    } catch (error) {
      setErrorMessage('Failed to remove pet accessory.');
      setSuccessMessage(null);
    }
  };

  /**
   * Handler for updating the signature
   */
  const handleUpdateSignature = async () => {
    if (!username) return;
    try {
      const updatedUser = await updateSignature(username, newSignatureText, newSignatureImage);
      setUserData(updatedUser);
      setEditSignatureMode(false);
      setSuccessMessage('Signature updated!');
      setErrorMessage(null);
    } catch (error) {
      setErrorMessage('Failed to update signature.');
      setSuccessMessage(null);
    }
  };

  /**
   * Handler for selecting a preset signature
   */
  const handleSelectPresetSignature = (presetType: 'default' | 'pet' | 'rank') => {
    if (!userData) return;

    switch (presetType) {
      case 'default':
        setNewSignatureText('I love Husky Overflow!');
        setNewSignatureImage('');
        break;
      case 'pet':
        if (userData.pet) {
          setNewSignatureText(`Hi, I'm ${userData.pet.name}!`);
          setNewSignatureImage(userData.pet.picture);
        }
        break;
      case 'rank':
        setNewSignatureText('');
        if (userData.rankTier === 'Bronze') {
          setNewSignatureImage('https://i.ibb.co/fzv9Yb76/Bronze-3-Rank.png');
        } else if (userData.rankTier === 'Silver') {
          setNewSignatureImage('https://i.ibb.co/jv3XJLCC/Silver-3-Rank.png');
        } else if (userData.rankTier === 'Gold') {
          setNewSignatureImage('https://i.ibb.co/1Yf8Y8qz/Gold-3-Rank.png');
        }
        break;
      default:
        break;
    }

    setShowPresetOptions(false);
  };

  return {
    userData,
    newPassword,
    confirmNewPassword,
    setNewPassword,
    setConfirmNewPassword,
    loading,
    editBioMode,
    setEditBioMode,
    newBio,
    setNewBio,
    editPetMode,
    setEditPetMode,
    newPetName,
    setNewPetName,
    newPetPicture,
    setNewPetPicture,
    selectedAccessory,
    setSelectedAccessory,
    successMessage,
    errorMessage,
    showConfirmation,
    setShowConfirmation,
    pendingAction,
    setPendingAction,
    canEditProfile,
    showPassword,
    togglePasswordVisibility,
    handleResetPassword,
    handleUpdateBiography,
    handleDeleteUser,
    handleUpdatePetName,
    handleUpdatePetPicture,
    handleAddPetAccessory,
    handleRemovePetAccessory,
    editSignatureMode,
    setEditSignatureMode,
    newSignatureText,
    setNewSignatureText,
    newSignatureImage,
    setNewSignatureImage,
    handleUpdateSignature,
    showPresetOptions,
    setShowPresetOptions,
    handleSelectPresetSignature,
  };
};

export default useProfileSettings;
