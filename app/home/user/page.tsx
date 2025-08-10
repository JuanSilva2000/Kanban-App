import { Header } from "@/app/components/Header";
import { getGroups } from "@/app/utils/user/user_utils";
import { getAdminGroups, getProfile } from "@/app/utils/utils";
import Link from "next/link";

const User = async () => {
  const profile = await getProfile();
  // const groups = await getAdminGroups();
  const groups_allowed = await getGroups();

  if (!groups_allowed) {
    return (
      <div className="flex flex-col items-center justify-center w-full p-8">
        <h1 className="text-3xl font-bold text-black w-full px-10 mb-1 border border-red-200 text-center">
          No tienes grupos asignados
        </h1>
      </div>
    );
  }

  // console.log('Groups allowed:', groups_allowed);

  return (
    <div>
      <Header profile={profile} showTitle={true} />
      <div className="flex flex-col items-center justify-center w-full p-8">
        {/* <h1 className="text-3xl font-bold text-black w-full px-10 mb-1 border border-red-200 text-center">Grupos</h1> */}
        <div className="flex flex-row flex-wrap items-center justify-center gap-10 p-1 mt-5">
            <div
              key={groups_allowed.groupId}
              className="
                        flex flex-col
                        items-center justify-center
                        bg-white
                        w-100 h-50 
                        border-2 border-white rounded-lg 
                        shadow-xl gap-1"
            >
              <h1 className='text-2xl font-bold text-black'>
                {groups_allowed.groupName}
              </h1>

              <Link
                href={`/home/user/group/${groups_allowed.groupId}/`}
                className="ml-4 bg-[#596AFD] text-white px-4 py-2 rounded cursor-pointer hover:bg-[#4E4675] my-5"
              >
                Ver grupo
              </Link>
            </div>
        </div>
      </div>
    </div>
  )
}

export default User;