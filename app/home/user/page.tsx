import { Header } from "@/app/components/Header";
import { getAdminGroups, getProfile } from "@/app/utils/utils";
import Link from "next/link";

const User = async () => {
  const profile = await getProfile();
  const groups = await getAdminGroups();

  return (
    <div>
      <Header profile={profile} showTitle={true} />
      <div className="flex flex-col items-center justify-center w-full p-8">
        {/* <h1 className="text-3xl font-bold text-black w-full px-10 mb-1 border border-red-200 text-center">Grupos</h1> */}
        <div className="flex flex-row flex-wrap items-center justify-center gap-10 p-1 mt-5">
          {groups.map((group) => (
            <div
              key={group.id}
              className="
                        flex flex-col
                        items-center justify-center
                        bg-white
                        w-100 h-50 
                        border-2 border-white rounded-lg 
                        shadow-xl gap-1"
            >
              <h1 className='text-2xl font-bold text-black'>
                {group.name}
              </h1>

              <Link
                href={`/home/user/group/${group.id}/`}
                className="ml-4 bg-[#596AFD] text-white px-4 py-2 rounded cursor-pointer hover:bg-[#4E4675] my-5"
              >
                Ver grupo
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default User;