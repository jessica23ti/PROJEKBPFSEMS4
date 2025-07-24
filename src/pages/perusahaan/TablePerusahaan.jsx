import { useEffect, useState } from "react";
import { supabase } from "../../../supabaseClient"; // sesuaikan path
import { getCurrentUserId, fetchByUserId } from "../../../model/userModel"; // sesuaikan path
import {
  MagnifyingGlassIcon,
  ChevronUpDownIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { PencilIcon, UserPlusIcon } from "@heroicons/react/24/solid";
import {
  Card,
  CardHeader,
  Input,
  Typography,
  Button,
  CardBody,
  Chip,
  CardFooter,
  Tabs,
  TabsHeader,
  Tab,
  Avatar,
  IconButton,
  Tooltip,
} from "@material-tailwind/react";

const TABS = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Monitored",
    value: "monitored",
  },
  {
    label: "Unmonitored",
    value: "unmonitored",
  },
];

const TABLE_HEAD = ["Member", "Function", "Status", "Employed", ""];

const TABLE_ROWS = [
  {
    img: "https://demos.creative-tim.com/test/corporate-ui-dashboard/assets/img/team-3.jpg",
    name: "John Michael",
    email: "john@creative-tim.com",
    job: "Manager",
    org: "Organization",
    online: true,
    date: "23/04/18",
  },
  {
    img: "https://demos.creative-tim.com/test/corporate-ui-dashboard/assets/img/team-2.jpg",
    name: "Alexa Liras",
    email: "alexa@creative-tim.com",
    job: "Programator",
    org: "Developer",
    online: false,
    date: "23/04/18",
  },
  {
    img: "https://demos.creative-tim.com/test/corporate-ui-dashboard/assets/img/team-1.jpg",
    name: "Laurent Perrier",
    email: "laurent@creative-tim.com",
    job: "Executive",
    org: "Projects",
    online: false,
    date: "19/09/17",
  },
  {
    img: "https://demos.creative-tim.com/test/corporate-ui-dashboard/assets/img/team-4.jpg",
    name: "Michael Levi",
    email: "michael@creative-tim.com",
    job: "Programator",
    org: "Developer",
    online: true,
    date: "24/12/08",
  },
  {
    img: "https://demos.creative-tim.com/test/corporate-ui-dashboard/assets/img/team-5.jpg",
    name: "Richard Gran",
    email: "richard@creative-tim.com",
    job: "Manager",
    org: "Executive",
    online: false,
    date: "04/10/21",
  },
];
const useRealtimeData = () => {
  const [dataUser, setDataUser] = useState([]);

  useEffect(() => {
    let subscription;

    const fetchAndSubscribe = async () => {
      const userId = await getCurrentUserId();
      const data = await fetchByUserId(userId, "OfferJobs_by_Perusahaan");
      setDataUser(data);

      // Langganan realtime untuk tabel tersebut
      subscription = supabase
        .channel("realtime:OfferJobs_by_Perusahaan")
        .on(
          "postgres_changes",
          {
            event: "*", // bisa "INSERT", "UPDATE", "DELETE"
            schema: "public",
            table: "OfferJobs_by_Perusahaan",
          },
          async (payload) => {
            console.log("Change received!", payload);
            // Ambil ulang data setelah perubahan
            const updated = await fetchByUserId(
              userId,
              "OfferJobs_by_Perusahaan"
            );
            setDataUser(updated);
          }
        )
        .subscribe();
    };

    fetchAndSubscribe();

    return () => {
      if (subscription) {
        supabase.removeChannel(subscription);
      }
    };
  }, []);

  return dataUser;
};
export default function TablePerusahaan() {
  const dataUser = useRealtimeData(); // ✅ panggil custom hook-nya
  const TABLE_HEAD = [
    "Job Name",
    "Country",
    "Posisition Level",
    "Job Description",
    "Key Responsibilities",
    "Skills Required  ",
  ];

  return (
    <>
      <div>
        <Card className="ml-1.5 w-full h-full">
          <CardHeader floated={false} shadow={false} className="rounded-none">
            {/* Header & Search */}
            <div className="flex justify-between items-center gap-8 mb-8">
              <div>
                <Typography variant="h5" color="blue-gray">
                  Members list
                </Typography>
                <Typography color="gray" className="mt-1 font-normal">
                  See information about all members
                </Typography>
              </div>
              <div className="flex sm:flex-row flex-col gap-2 shrink-0">
                <Button variant="outlined" size="sm">
                  view all
                </Button>
                <Link to="/DashboardPerusahaan/Offerjob">
                  <Button className="flex items-center gap-3" size="sm">
                    <UserPlusIcon strokeWidth={2} className="w-4 h-4" /> Add
                    member
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex md:flex-row flex-col justify-between items-center gap-4">
              <Tabs value="all" className="w-full md:w-max">
                <TabsHeader>
                  {["All", "Monitored", "Unmonitored"].map((label) => (
                    <Tab key={label} value={label.toLowerCase()}>
                      &nbsp;&nbsp;{label}&nbsp;&nbsp;
                    </Tab>
                  ))}
                </TabsHeader>
              </Tabs>
              <div className="w-full md:w-72">
                <Input
                  label="Search"
                  icon={<MagnifyingGlassIcon className="w-5 h-5" />}
                />
              </div>
            </div>
          </CardHeader>

          {/* Table */}
          <CardBody className="px-0 overflow-scroll">
            <table className="mt-4 w-full min-w-max text-left table-auto">
              <thead>
                <tr>
                  {TABLE_HEAD.map((head, index) => (
                    <th
                      key={head}
                      className="bg-blue-gray-50/50 hover:bg-blue-gray-50 p-4 border-y border-blue-gray-100 transition-colors cursor-pointer"
                    >
                      <Typography
                        variant="small"
                        color="blue-gray"
                        className="flex justify-between items-center gap-2 opacity-70 font-normal leading-none"
                      >
                        {head}
                        {index !== TABLE_HEAD.length - 1 && (
                          <ChevronUpDownIcon
                            strokeWidth={2}
                            className="w-4 h-4"
                          />
                        )}
                      </Typography>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dataUser?.map((item, index) => {
                  const isOnline = status === "aktif"; // contoh kondisi

                  return (
                    <tr key={index}>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex flex-col">
                            <Typography
                              variant="small"
                              color="blue-gray"
                              className="font-normal"
                            >
                              {item?.Nama_Posisi}
                            </Typography>
                            <Typography
                              variant="small"
                              color="blue-gray"
                              className="opacity-70 font-normal"
                            >
                              {item?.Lokasi}
                            </Typography>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <Typography variant="small" color="blue-gray">
                          {item?.Level_Posisi}
                        </Typography>
                      </td>
                      <td className="p-4">
                        <Chip
                          variant="ghost"
                          size="sm"
                          value={isOnline ? "Online" : "Offline"}
                          color={isOnline ? "green" : "blue-gray"}
                        />
                      </td>
                      <td className="p-4">
                        <Typography variant="small" color="blue-gray">
                          {item?.Job_description}
                        </Typography>
                      </td>
                      <td className="p-4">
                        <Tooltip content="Edit Data">
                          <IconButton variant="text">
                            <PencilIcon className="w-4 h-4" />
                          </IconButton>
                        </Tooltip>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </CardBody>
          <CardFooter className="flex justify-between items-center p-4 border-t border-blue-gray-50">
            <Typography variant="small" color="blue-gray">
              Page 1 of 10
            </Typography>
            <div className="flex gap-2">
              <Button variant="outlined" size="sm">
                Previous
              </Button>
              <Button variant="outlined" size="sm">
                Next
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </>
  );
}
