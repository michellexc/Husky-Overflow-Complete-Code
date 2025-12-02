import React from 'react';
import './index.css';

interface UserSignatureProps {
  signatureText?: string;
  signatureImage?: string;
}

/**
 * UserSignature component that displays a user's signature text and/or image.
 *
 * @param signatureText - The text content of the user's signature
 * @param signatureImage - The URL of the user's signature image
 */
const UserSignature = ({ signatureText, signatureImage }: UserSignatureProps) => {
  if (!signatureText && !signatureImage) {
    return null;
  }

  return (
    <div className='user-signature'>
      {signatureText && <div className='signature-text'>{signatureText}</div>}
      {signatureImage && (
        <div className='signature-image'>
          <img src={signatureImage} alt='User signature' />
        </div>
      )}
    </div>
  );
};

export default UserSignature;
