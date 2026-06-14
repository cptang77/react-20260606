export default function Search({ searchTerm, setSearchTerm }) {
  return (
    <div className="text-white text-3xl">
      <div className="flex flex-row items-center gap-4">
        <img
          src="../../assets/search.svg"
          alt="search icon"
          className="w-6 h-6 m-0"
        />
        <input
          type="text"
          placeholder="Search for movies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );
}
