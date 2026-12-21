"use client";
export default function MemberSearch() {
  const handleSearch = (e) => {
    console.log(e.target.value);

    return e.target.value;
  };

  return (
    <input
      className="w-2/3 p-2 bg-white  text-emerald-600"
      id="search-box"
      name="search-box"
      placeholder="Member Search"
      onChange={handleSearch}
    />
  );
}
