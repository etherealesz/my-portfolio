import cvFile from "../downloads/Enardo_Stefanus_CV.pdf";
import { Profile } from "../_models/ProfileModel";

export const PROFILE: Profile = {
  firstName: "Enardo",
  lastName: "Stefanus",
  name: "Enardo Stefanus",
  roles: ["Full-Stack Developer", "Data Analyst"],
  city: "Jakarta",
  coordinates: "06°10′S  106°49′E",
  timeZone: "Asia/Jakarta",
  tzLabel: "WIB",
  email: "stefanus.enardo05@gmail.com",
  phone: "+62 817-5731-732",
  location: "West Jakarta, Indonesia",
  cv: cvFile,
  cvName: "Enardo_Stefanus_CV.pdf",
  socials: [
    {
      label: "GitHub",
      handle: "etherealesz",
      href: "https://github.com/etherealesz",
    },
    {
      label: "LinkedIn",
      handle: "enardo-dev",
      href: "https://linkedin.com/in/enardo-dev",
    },
    {
      label: "Instagram",
      handle: "stefanusenardo",
      href: "https://instagram.com/stefanusenardo",
    },
  ],
  current: [
    { role: "Full-Stack Developer", org: "Pharos Group", since: "Dec 2025" },
    { role: "Assistant Lecturer", org: "FTI Tarumanagara", since: "Feb 2025" },
  ],
};
