import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";

import CompanyCard from "../Components/CompanyCard";
import { companies } from "../Data/data";

export default function Companies() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All Locations");
  const [packageFilter, setPackageFilter] = useState("All Packages");

  const filteredCompanies = useMemo(() => {
    return companies.filter((company) => {
      const searchMatch =
        company.name.toLowerCase().includes(search.toLowerCase()) ||
        company.role.toLowerCase().includes(search.toLowerCase());

      const locationMatch =
        location === "All Locations" ||
        company.location === location;

      let packageMatch = true;

      if (packageFilter === "4+ LPA") {
        packageMatch = !company.package.startsWith("3");
      }

      if (packageFilter === "6+ LPA") {
        packageMatch =
          company.package.includes("6") ||
          company.package.includes("7") ||
          company.package.includes("8") ||
          company.package.includes("9");
      }

      return searchMatch && locationMatch && packageMatch;
    });
  }, [search, location, packageFilter]);

  return (
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">OPPORTUNITIES</span>
          <h1>Explore Companies</h1>
          <p>
            Find companies that match your skills and career goals.
          </p>
        </div>
      </div>

      <div className="filter-bar">
        <div className="search-filter">
          <Search size={17} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search companies..."
          />
        </div>

        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
          <option>All Locations</option>
          <option>Bangalore</option>
          <option>Pune</option>
          <option>Hyderabad</option>
          <option>Noida</option>
          <option>Mumbai</option>
        </select>

        <select
          value={packageFilter}
          onChange={(e) => setPackageFilter(e.target.value)}
        >
          <option>All Packages</option>
          <option>4+ LPA</option>
          <option>6+ LPA</option>
        </select>

        <button className="filter-button">
          <SlidersHorizontal size={16} />
          Filter
        </button>
      </div>

      <div className="company-grid">
        {filteredCompanies.map((company) => (
          <CompanyCard
            key={company.id}
            company={company}
          />
        ))}
      </div>

      {filteredCompanies.length === 0 && (
        <div className="empty-state">
          <Search size={30} />
          <h3>No companies found</h3>
          <p>Try changing your search or filters.</p>
        </div>
      )}
    </div>
  );
}