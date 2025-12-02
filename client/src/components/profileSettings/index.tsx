import React from 'react';
import {
  Box,
  Button,
  Card,
  CircularProgress,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  IconButton,
  TextField,
  Typography,
  Paper,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import PetsIcon from '@mui/icons-material/Pets';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PersonIcon from '@mui/icons-material/Person';
import PasswordIcon from '@mui/icons-material/VpnKey';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import WarningIcon from '@mui/icons-material/Warning';
import BadgeIcon from '@mui/icons-material/Badge';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CategoryIcon from '@mui/icons-material/Category';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import BorderColorIcon from '@mui/icons-material/BorderColor';

import useProfileSettings from '../../hooks/useProfileSettings';
import './index.css';

/**
 * The ProfileSettings component allows users to update their profile information,
 * reset passwords, manage their pets, and delete their account if they have permission.
 * It respects the global color schemes including colorblind modes.
 */
const ProfileSettings: React.FC = () => {
  const {
    userData,
    loading,
    editBioMode,
    newBio,
    newPassword,
    confirmNewPassword,
    successMessage,
    errorMessage,
    showConfirmation,
    pendingAction,
    canEditProfile,
    showPassword,
    togglePasswordVisibility,
    editPetMode,
    setEditPetMode,
    newPetName,
    setNewPetName,
    setNewPetPicture,
    setEditBioMode,
    setNewBio,
    setNewPassword,
    setConfirmNewPassword,
    setShowConfirmation,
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
  } = useProfileSettings();

  const alternatePets = [
    'https://i.ibb.co/1fdpX3SC/Screenshot-2025-03-18-231035.png',
    'https://i.ibb.co/0VBfzTTs/Screenshot-2025-03-18-231058.png',
    'https://i.ibb.co/j9ScMWVR/Screenshot-2025-03-18-231105.png',
    'https://i.ibb.co/99HghGNt/Screenshot-2025-03-18-231119.png',
  ];

  const accessories = [
    'https://i.ibb.co/gZ6SxcX3/bone-shaped-treats-dogs-vector-600nw-2240505847.webp',
    'https://i.ibb.co/QFmMyk0B/soft-bear-toy-cartoon-stuffed-animal-icon-81894-9022.jpg',
    'https://i.ibb.co/nW7db0c/dog-s-ball-with-paw-color-icon-pet-toy-isolated-illustration-vector.jpg',
    'https://i.ibb.co/9HR1SSJs/vertical-soft-scratching-post-for-a-pet-the-kitten-sharpens-its-claws-cat-toy-free-vector.jpg',
    'https://i.ibb.co/cSSmWmCW/8500366.png',
    'https://i.ibb.co/qL7fhsR7/cat-stuff-pets-accessory-vector-600nw-500712796.webp',
    'https://i.ibb.co/WT5BznZ/istockphoto-1068306958-612x612.jpg',
    'https://i.ibb.co/rRs6sYgx/istockphoto-1304869626-612x612.jpg',
    'https://i.ibb.co/KxW2p2g2/istockphoto-1225607311-612x612.jpg',
    'https://i.ibb.co/27GqV1W2/360-F-165374504_c-Hm4j-Vv-Vq-Cfxu7g-KEGS1-Lo-Kz-OOSpb-Fa4.jpg',
    'https://i.ibb.co/7JmdX69v/istockphoto-1422783117-612x612.jpg',
    'https://i.ibb.co/dsPZnhNG/red-dog-collar-gold-token-600nw-2235647329.webp',
  ];

  if (loading) {
    return (
      <div className='loading-container'>
        <CircularProgress className='progress' />
      </div>
    );
  }

  return (
    <Container maxWidth='md' className='profile-settings-container'>
      <div className='profile-card'>
        <Typography variant='h4' className='profile-title'>
          Profile
        </Typography>

        {successMessage && (
          <Box className='success-message'>
            <Typography>{successMessage}</Typography>
          </Box>
        )}

        {errorMessage && (
          <Box className='error-message'>
            <Typography>{errorMessage}</Typography>
          </Box>
        )}

        {userData ? (
          <>
            <Typography variant='h5' className='section-title'>
              <PersonIcon className='section-icon' />
              General Information
            </Typography>

            <Box className='info-section'>
              <Typography variant='body1' className='info-item'>
                <BadgeIcon className='info-icon' />
                <strong>Username:</strong> {userData.username}
              </Typography>
            </Box>

            {/* Signature Section */}
            <Divider className='section-divider' />
            <Typography variant='h5' className='section-title'>
              <BorderColorIcon className='section-icon' />
              Signature
            </Typography>

            <Box className='info-section'>
              {!editSignatureMode ? (
                <>
                  <Box className='signature-display'>
                    {userData.signatureText && (
                      <Typography variant='body1' className='info-item'>
                        <MenuBookIcon className='info-icon' />
                        <strong>Text:</strong> {userData.signatureText}
                      </Typography>
                    )}
                    {userData.signatureImage && (
                      <Box className='signature-image-container' sx={{ mt: 1 }}>
                        <Card className='signature-image-card'>
                          <img
                            src={userData.signatureImage}
                            alt='Signature'
                            className='signature-image'
                            style={{ maxWidth: '200px', maxHeight: '100px' }}
                          />
                        </Card>
                      </Box>
                    )}
                    {canEditProfile && (
                      <Button
                        variant='contained'
                        startIcon={<EditIcon />}
                        onClick={() => {
                          setEditSignatureMode(true);
                          setNewSignatureText(userData.signatureText || '');
                          setNewSignatureImage(userData.signatureImage || '');
                        }}
                        className='edit-signature-button'
                        sx={{ mt: 2 }}>
                        Edit Signature
                      </Button>
                    )}
                  </Box>
                </>
              ) : (
                <Box className='signature-edit'>
                  <TextField
                    fullWidth
                    label='Signature Text'
                    variant='outlined'
                    size='small'
                    value={newSignatureText}
                    onChange={e => setNewSignatureText(e.target.value)}
                    className='signature-input'
                    placeholder='Enter your signature text'
                    sx={{ mb: 2 }}
                  />

                  <TextField
                    fullWidth
                    label='Signature Image URL'
                    variant='outlined'
                    size='small'
                    value={newSignatureImage}
                    onChange={e => setNewSignatureImage(e.target.value)}
                    className='signature-input'
                    placeholder='Enter image URL'
                    sx={{ mb: 2 }}
                  />

                  {newSignatureImage && (
                    <Box className='signature-preview' sx={{ mb: 2 }}>
                      <Typography variant='subtitle2' sx={{ mb: 1 }}>
                        Preview:
                      </Typography>
                      <Card className='signature-preview-card'>
                        <img
                          src={newSignatureImage}
                          alt='Signature preview'
                          style={{ maxWidth: '200px', maxHeight: '100px' }}
                        />
                      </Card>
                    </Box>
                  )}

                  <Button
                    variant='outlined'
                    onClick={() => setShowPresetOptions(!showPresetOptions)}
                    className='preset-options-button'
                    sx={{ mb: 2 }}>
                    Select Default Signature
                  </Button>

                  {showPresetOptions && (
                    <Box className='preset-signature-options' sx={{ mb: 2 }}>
                      <Typography variant='subtitle2' sx={{ mb: 1 }}>
                        Choose a preset signature:
                      </Typography>
                      <Box sx={{ display: 'flex', gap: '1rem' }}>
                        <Button
                          variant='outlined'
                          size='small'
                          onClick={() => handleSelectPresetSignature('default')}
                          className='preset-button'>
                          Default
                        </Button>
                        <Button
                          variant='outlined'
                          size='small'
                          onClick={() => handleSelectPresetSignature('pet')}
                          disabled={!userData?.pet}
                          className='preset-button'>
                          Pet
                        </Button>
                        <Button
                          variant='outlined'
                          size='small'
                          onClick={() => handleSelectPresetSignature('rank')}
                          className='preset-button'>
                          Rank
                        </Button>
                      </Box>
                    </Box>
                  )}

                  <Box className='signature-actions'>
                    <Button
                      variant='contained'
                      startIcon={<SaveIcon />}
                      onClick={handleUpdateSignature}
                      className='save-button'>
                      Save
                    </Button>
                    <Button
                      variant='outlined'
                      startIcon={<CancelIcon />}
                      onClick={() => setEditSignatureMode(false)}
                      className='cancel-button'>
                      Cancel
                    </Button>
                  </Box>
                </Box>
              )}
            </Box>

            {/* Biography Section */}
            <Box className='info-section'>
              <Typography variant='body1' className='bio-label'>
                <MenuBookIcon className='info-icon' />
                <strong>Biography:</strong>
                {!editBioMode ? (
                  <>
                    <span className='bio-text'>{userData.biography || 'No biography yet.'}</span>
                    {canEditProfile && (
                      <IconButton
                        className='edit-button'
                        onClick={() => {
                          setEditBioMode(true);
                          setNewBio(userData.biography || '');
                        }}>
                        <EditIcon />
                      </IconButton>
                    )}
                  </>
                ) : (
                  <Box className='bio-edit'>
                    <TextField
                      fullWidth
                      multiline
                      rows={3}
                      size='small'
                      value={newBio}
                      onChange={e => setNewBio(e.target.value)}
                      className='bio-input'
                    />
                    <Box className='bio-actions'>
                      <Button
                        variant='contained'
                        startIcon={<SaveIcon />}
                        onClick={handleUpdateBiography}
                        className='save-button'>
                        Save
                      </Button>
                      <Button
                        variant='outlined'
                        startIcon={<CancelIcon />}
                        onClick={() => setEditBioMode(false)}
                        className='cancel-button'>
                        Cancel
                      </Button>
                    </Box>
                  </Box>
                )}
              </Typography>
            </Box>

            <Box className='info-section'>
              <Typography variant='body1' className='info-item'>
                <AccessTimeIcon className='info-icon' />
                <strong>Date Joined:</strong>{' '}
                {userData.dateJoined ? new Date(userData.dateJoined).toLocaleDateString() : 'N/A'}
              </Typography>
            </Box>

            {/* Reset Password Section */}
            {canEditProfile && (
              <>
                <Divider className='section-divider' />
                <Typography variant='h5' className='section-title'>
                  <PasswordIcon className='section-icon' />
                  Reset Password
                </Typography>

                <TextField
                  fullWidth
                  type={showPassword ? 'text' : 'password'}
                  label='New Password'
                  variant='outlined'
                  size='small'
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  className='password-input'
                />

                <TextField
                  fullWidth
                  type={showPassword ? 'text' : 'password'}
                  label='Confirm New Password'
                  variant='outlined'
                  size='small'
                  value={confirmNewPassword}
                  onChange={e => setConfirmNewPassword(e.target.value)}
                  className='password-input'
                />

                <Button
                  startIcon={showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  variant='outlined'
                  onClick={togglePasswordVisibility}
                  className='visibility-button'>
                  {showPassword ? 'Hide Passwords' : 'Show Passwords'}
                </Button>

                <Button variant='contained' onClick={handleResetPassword} className='reset-button'>
                  Reset
                </Button>
              </>
            )}

            {/* Pet Section */}
            <Divider className='section-divider' />
            <Typography variant='h5' className='section-title pet-section-title'>
              <PetsIcon className='section-icon' />
              Pet Section
            </Typography>

            {canEditProfile && userData.pet && (
              <Button
                variant='contained'
                startIcon={<EditIcon />}
                onClick={() => {
                  setEditPetMode(true);
                  setNewPetPicture(
                    userData.pet?.picture ||
                      'https://i.ibb.co/1fdpX3SC/Screenshot-2025-03-18-231035.png',
                  );
                  setNewPetName(userData.pet?.name || '');
                }}
                className='edit-pet-button'>
                Edit Pet
              </Button>
            )}

            {/* Pet Name and Image */}
            <Box className='pet-info-section'>
              <Typography variant='h6' className='pet-name-label'>
                <BadgeIcon className='info-icon' />
                Pet Name
              </Typography>

              {userData.pet && !editPetMode && (
                <Typography variant='body1' className='pet-name'>
                  {userData.pet.name}
                </Typography>
              )}

              {userData.pet && editPetMode && (
                <TextField
                  fullWidth
                  label='Pet Name'
                  variant='outlined'
                  size='small'
                  value={newPetName}
                  onChange={e => setNewPetName(e.target.value)}
                  className='pet-name-input'
                />
              )}

              {userData.pet && (
                <>
                  <Box className='pet-image-container'>
                    <Card className='pet-image-card'>
                      <img src={userData.pet.picture} alt='Pet picture' className='pet-image' />
                    </Card>
                  </Box>

                  <Typography variant='h6' className='accessories-title'>
                    <CategoryIcon className='section-icon' />
                    Pet Accessories
                  </Typography>

                  <div className='accessories-container'>
                    {userData.pet?.accessories?.length > 0 ? (
                      userData.pet.accessories.map((picture, index) => (
                        <div key={index} className='accessory-item'>
                          <Card className='accessory-card'>
                            <div className='accessory-image-container'>
                              <img
                                src={picture}
                                alt={`Accessory ${index + 1}`}
                                className='accessory-image'
                              />
                            </div>
                            <Button
                              variant='outlined'
                              color='error'
                              size='small'
                              disabled={!canEditProfile}
                              onClick={() => handleRemovePetAccessory(picture)}
                              className='remove-button'>
                              Remove
                            </Button>
                          </Card>
                        </div>
                      ))
                    ) : (
                      <Typography variant='body2' className='no-accessories'>
                        No accessories to display
                      </Typography>
                    )}
                  </div>
                </>
              )}
            </Box>

            {/* Edit Pet Section */}
            {userData.pet && editPetMode && (
              <>
                <Divider className='section-divider' />
                <Typography variant='h6' className='section-title'>
                  <PhotoLibraryIcon className='section-icon' />
                  Change your Pet
                </Typography>

                <div className='pet-selection-container'>
                  {alternatePets.map((picture, index) => (
                    <div key={index} className='pet-selection-item'>
                      <Card className='pet-card'>
                        <div className='pet-image-container'>
                          <img
                            src={picture}
                            alt={`Pet ${index + 1}`}
                            className='alternate-pet-image'
                          />
                        </div>
                        <Button
                          variant='contained'
                          size='small'
                          onClick={() => handleUpdatePetPicture(picture)}
                          className='choose-button'>
                          Choose
                        </Button>
                      </Card>
                    </div>
                  ))}
                </div>

                <Box className='shop-section'>
                  <Typography variant='h6' className='shop-title'>
                    <ShoppingCartIcon className='shop-icon' />
                    Pet Shop
                  </Typography>

                  <Paper className='balance-card'>
                    <Typography variant='subtitle1' className='balance-text'>
                      <MonetizationOnIcon className='balance-icon' />
                      <strong>Balance:</strong> {userData.coins} coins
                    </Typography>
                    <Typography variant='body2' className='price-info'>
                      All items in the pet shop cost 5 coins.
                    </Typography>
                  </Paper>

                  <div className='shop-items-container'>
                    {accessories.map((accessory, index) => (
                      <div key={index} className='shop-item'>
                        <Card className='accessory-shop-card'>
                          <div className='shop-image-container'>
                            <img
                              src={accessory}
                              alt={`Accessory ${index + 1}`}
                              className='shop-item-image'
                            />
                          </div>
                          <Button
                            variant='contained'
                            color='secondary'
                            size='small'
                            disabled={userData.pet?.accessories?.includes(accessory)}
                            onClick={() => handleAddPetAccessory(accessory)}
                            className='equip-button'>
                            Equip
                          </Button>
                        </Card>
                      </div>
                    ))}
                  </div>
                </Box>

                <Box className='pet-edit-actions'>
                  <Button
                    variant='contained'
                    startIcon={<SaveIcon />}
                    onClick={() => {
                      setEditPetMode(false);
                      handleUpdatePetName();
                    }}
                    className='save-changes-button'>
                    Save Changes
                  </Button>
                  <Button
                    variant='outlined'
                    onClick={() => setEditPetMode(false)}
                    className='cancel-button'>
                    Cancel
                  </Button>
                </Box>
              </>
            )}

            {/* Danger Zone */}
            {canEditProfile && (
              <>
                <Divider className='section-divider' />
                <Paper className='danger-zone'>
                  <Typography variant='h5' className='danger-title'>
                    <WarningIcon className='danger-icon' />
                    Danger Zone
                  </Typography>
                  <Button
                    variant='contained'
                    color='error'
                    startIcon={<DeleteForeverIcon />}
                    onClick={handleDeleteUser}
                    className='delete-button'>
                    Delete This User
                  </Button>
                </Paper>
              </>
            )}
          </>
        ) : (
          <Typography variant='body1' className='no-data'>
            No user data found. Make sure the username parameter is correct.
          </Typography>
        )}
      </div>

      {/* Confirmation Dialog for Delete */}
      <Dialog
        open={showConfirmation}
        onClose={() => setShowConfirmation(false)}
        className='confirmation-dialog'>
        <DialogTitle className='dialog-title'>Confirm Account Deletion</DialogTitle>
        <DialogContent>
          <DialogContentText className='dialog-content'>
            Are you sure you want to delete user <strong>{userData?.username}</strong>? This action
            cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions className='dialog-actions'>
          <Button onClick={() => setShowConfirmation(false)} className='cancel-delete'>
            Cancel
          </Button>
          <Button
            onClick={() => pendingAction && pendingAction()}
            color='error'
            variant='contained'
            className='confirm-delete'>
            Confirm Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ProfileSettings;
