import { AiOutlineDelete } from "react-icons/ai";
import { useEffect, useState } from "react";
import { supabase } from "../../../supabaseClient";
import { getCurrentUserId, fetchByUserId } from "../../../model/userModel";
import {
  MagnifyingGlassIcon,
  ChevronUpDownIcon,
  PencilIcon,
  UserPlusIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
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
  IconButton,
  Tooltip,
} from "@material-tailwind/react";

const TABLE_HEAD = [
  "Job Name",
  "Country",
  "Position Level",
  "Status",
  "Job Description",
  "Key Responsibilities",
  "Skills Required",
  "Action",
];

const useRealtimeData = () => {
  const [dataUser, setDataUser] = useState([]);

  useEffect(() => {
    let subscription;

    const fetchAndSubscribe = async () => {
      const userId = await getCurrentUserId();
      const data = await fetchByUserId(userId, "OfferJobs_by_Perusahaan");
      setDataUser(data);

      subscription = supabase
        .channel("realtime:OfferJobs_by_Perusahaan")
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "OfferJobs_by_Perusahaan",
          },
          async () => {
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
      if (subscription) supabase.removeChannel(subscription);
    };
  }, []);

  return dataUser;
};

export default function TablePerusahaan() {
  const dataUser = useRealtimeData();

  return (
    <Card className="mt-5 mb-20 ml-1.5 w-full h-full">
      <CardHeader floated={false} shadow={false} className="rounded-none">
        <div className="flex justify-between items-center gap-8 mb-8">
          <div>
            <Typography variant="h5" color="blue-gray">
              Job List
            </Typography>
            <Typography color="gray" className="mt-1 font-normal">
              All job offers you've posted
            </Typography>
          </div>
          <div className="flex sm:flex-row flex-col gap-2">
            <Button variant="outlined" size="sm">
              View All
            </Button>
            <Link to="/DashboardPerusahaan/Offerjob">
              <Button className="flex items-center gap-3" size="sm">
                <UserPlusIcon className="w-4 h-4" /> Add Job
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

      <CardBody className="px-0 overflow-auto">
        <table className="mt-4 w-full min-w-max text-left table-auto">
          <thead className="bg-purple-100 p-4 border-y border-blue-gray-100 transition-colors cursor-pointer">
            <tr>
              {TABLE_HEAD.map((head, index) => (
                <th
                  key={head}
                  className="bg-blue-gray-50/50 p-4 border-y border-blue-gray-100"
                >
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="flex justify-between items-center gap-2 font-medium"
                  >
                    {head}
                    {index !== TABLE_HEAD.length - 1 && (
                      <ChevronUpDownIcon className="w-4 h-4" />
                    )}
                  </Typography>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dataUser?.map((item, index) => (
              <tr key={index} className="hover:bg-purple-50">
                <td className="p-4">
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="font-normal"
                  >
                    {item?.Nama_Posisi}
                  </Typography>
                </td>
                <td className="p-4">
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="opacity-70 font-normal"
                  >
                    {item?.Lokasi}
                  </Typography>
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
                    value={item?.status === "aktif" ? "Online" : "Offline"}
                    color={item?.status === "aktif" ? "green" : "blue-gray"}
                  />
                </td>
                <td className="p-4 max-w-xs">
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="break-words whitespace-normal"
                  >
                    {item?.Job_description}
                  </Typography>
                </td>
                <td className="p-4 max-w-xs">
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="break-words whitespace-normal"
                  >
                    {item?.Key_Responsibilities}
                  </Typography>
                </td>
                <td className="p-4 max-w-xs">
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="break-words whitespace-normal"
                  >
                    {item?.Skills_Required}
                  </Typography>
                </td>
                <td className="p-4">
                  <Tooltip content="Edit Data">
                    <IconButton variant="text">
                      <PencilIcon className="w-4 h-4 text-blue-600" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip content="Edit Data">
                    <IconButton variant="text">
                      <AiOutlineDelete className="text-red-600 text-xl" />
                    </IconButton>
                  </Tooltip>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardBody>

      <CardFooter className="flex justify-between items-center p-4 border-t border-blue-gray-50">
        <Typography variant="small" color="blue-gray">
          Page 1 of 1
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
  );
}
