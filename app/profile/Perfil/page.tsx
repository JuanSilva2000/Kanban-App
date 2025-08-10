import { getProfile } from '@/app/utils/utils';
import React from 'react';
import ProfileEditor from '@/app/components/ProfileEditor';
import { Header } from '@/app/components/Header';

const page = async () => {
  const userInfo = await getProfile();

  if (!userInfo) {
    return <div>Error al cargar la información del usuario</div>;
  }

  return (
    <>
      <div className="flex flex-col h-screen">
        <Header profile={userInfo} showTitle={false} />
        <ProfileEditor userInfo={userInfo} />
      </div>
    </>
  );
}

export default page;
