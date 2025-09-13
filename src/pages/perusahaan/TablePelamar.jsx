import React, { useState } from "react";
import {
  MagnifyingGlassIcon,
  ChevronUpDownIcon,
  PencilIcon,
} from "@heroicons/react/24/outline";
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
  { label: "All", value: "all" },
  { label: "Monitored", value: "monitored" },
  { label: "Unmonitored", value: "unmonitored" },
];

const TABLE_HEAD = ["Member", "Function", "Status", "Employed", ""];

const TABLE_ROWS = [
  {
    img: "https://demos.creative-tim.com/test/corporate-ui-dashboard/assets/img/team-3.jpg",
    name: "Jessica Nathania",
    email: "jessicanathania72@gmail.com",
    job: "Programming",
    org: "React",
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

export default function TablePelamar() {
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const itemsPerPage = 3;

  const filteredRows = TABLE_ROWS.filter((row) => {
    const matchesTab =
      tab === "all" ||
      (tab === "monitored" && row.online) ||
      (tab === "unmonitored" && !row.online);
    const matchesSearch =
      row.name.toLowerCase().includes(search.toLowerCase()) ||
      row.email.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const totalPages = Math.ceil(filteredRows.length / itemsPerPage);
  const paginatedRows = filteredRows.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <Card className="mt-4 mb-4 ml-4 w-full h-full">
      <CardHeader floated={false} shadow={false} className="bg-white">
        <div className="flex justify-between items-center gap-8 mb-8">
          <div>
            <Typography variant="h5" color="blue-gray">
              Data Pelamar
            </Typography>
            <Typography color="gray" className="mt-1 font-normal">
              Lihat Informasi Untuk Semua Member
            </Typography>
          </div>
          <div className="flex sm:flex-row flex-col gap-2 shrink-0">
            <Button variant="gradient" size="sm" color="purple">
              Lihat Semua
            </Button>
          </div>
        </div>
        <div className="flex md:flex-row flex-col justify-between items-center gap-4">
          <Tabs value={tab} className="w-full md:w-max">
            <TabsHeader>
              {TABS.map(({ label, value }) => (
                <Tab key={value} value={value} onClick={() => setTab(value)}>
                  {label}
                </Tab>
              ))}
            </TabsHeader>
          </Tabs>
          <div className="w-full md:w-72">
            <Input
              label="Search"
              icon={<MagnifyingGlassIcon className="w-5 h-5" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </CardHeader>
      <CardBody className="px-0 overflow-scroll">
        <table className="mt-4 w-full min-w-max text-left table-auto">
          <thead>
            <tr>
              {TABLE_HEAD.map((head, index) => (
                <th
                  key={head}
                  className="bg-purple-100 p-4 border-y border-blue-gray-100 transition-colors cursor-pointer"
                >
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="flex justify-between items-center gap-2 font-semibold"
                  >
                    {head}
                    {index !== TABLE_HEAD.length - 1 && (
                      <ChevronUpDownIcon strokeWidth={2} className="w-4 h-4" />
                    )}
                  </Typography>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedRows.map(
              ({ img, name, email, job, org, online, date }, index) => (
                <tr key={name} className="hover:bg-purple-50">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <Avatar src={img} alt={name} size="sm" />
                      <div className="flex flex-col">
                        <Typography variant="small" color="blue-gray">
                          {name}
                        </Typography>
                        <Typography
                          variant="small"
                          color="blue-gray"
                          className="opacity-70"
                        >
                          {email}
                        </Typography>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-col">
                      <Typography variant="small" color="blue-gray">
                        {job}
                      </Typography>
                      <Typography
                        variant="small"
                        color="blue-gray"
                        className="opacity-70"
                      >
                        {org}
                      </Typography>
                    </div>
                  </td>
                  <td className="p-4">
                    <Chip
                      variant="ghost"
                      size="sm"
                      value={online ? "online" : "offline"}
                      color={online ? "green" : "blue-gray"}
                    />
                  </td>
                  <td className="p-4">
                    <Typography variant="small" color="blue-gray">
                      {date}
                    </Typography>
                  </td>
                  <td className="p-4">
                    <Tooltip content="Edit User">
                      <IconButton variant="text">
                        <PencilIcon className="w-4 h-4" />
                      </IconButton>
                    </Tooltip>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </CardBody>
      <CardFooter className="flex justify-between items-center p-4 border-t border-blue-gray-50">
        <Typography variant="small" color="blue-gray">
          Page {page} of {totalPages}
        </Typography>
        <div className="flex gap-2">
          <Button
            variant="outlined"
            size="sm"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </Button>
          <Button
            variant="outlined"
            size="sm"
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
