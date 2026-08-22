import { FaSearch } from "react-icons/fa";
import { Link, useNavigate, useSearchParams } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-hot-toast";
import { useEffect, useState } from "react";
import {
  deleteUserStart,
  deleteUserSuccess,
  deleteUserFailure,
} from "../redux/user/userSlice.js";

function Navbar() {
  const { currentUser } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(
    searchParams.get("searchTerm") || "",
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set("searchTerm", searchTerm);
    const searchQuery = urlParams.toString();
    navigate(`/search?${searchQuery}`);
  };

  useEffect(() => {
    const searchTermfromURL = searchParams.get("searchTerm");

    const SetSearch = () => {
      if (searchTermfromURL) {
        setSearchTerm(searchTermfromURL);
      } else {
        setSearchTerm("");
      }
    };

    SetSearch();
  }, [searchParams]);

  const handleLogOut = async () => {
    try {
      dispatch(deleteUserStart());

      const response = await fetch(
        `${import.meta.env.VITE_FRONTEND_URL}/user/logout`,
        {
          method: "GET",
          credentials: "include",
        },
      );

      const result = await response.json();
      if (response.ok) {
        navigate("/");
        dispatch(deleteUserSuccess(result));
        toast.success(result.message);
      } else {
        dispatch(deleteUserFailure(result.message));
      }
    } catch (error) {
      dispatch(deleteUserFailure(error.message));
    }
  };

  return (
    <>
      <header className="bg-slate-200 shadow-md">
        <div className="flex justify-between items-center mx-auto p-3 max-w-6xl">
          <h1 className="md:w-50 w-25">
            <Link to="/">
              <img src="/logo.png" alt="Logo" />
            </Link>
          </h1>
          <form className="bg-slate-100 p-3 rounded-lg flex items-center">
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent focus:outline-none w-24 sm:w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button onClick={handleSubmit}>
              <FaSearch className="text-slate-600 cursor-pointer" />
            </button>
          </form>
          <ul className="flex gap-4 items-center">
            <Link to="/">
              <li className="hidden sm:inline text-slate-700 hover:underline">
                Home
              </li>
            </Link>
            <Link to="/about">
              <li className="hidden sm:inline text-slate-700 hover:underline">
                About
              </li>
            </Link>
            {currentUser ? (
              <div className="relative">
                <button type="button" onClick={() => setOpen(!open)}>
                  <img
                    src={
                      currentUser.avator.url
                        ? currentUser.avator.url
                        : "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAJQAmgMBEQACEQEDEQH/xAAcAAACAgMBAQAAAAAAAAAAAAAABgUHAgMEAQj/xAA9EAABAwMBBQQHBgUEAwAAAAABAAIDBAURBhIhMUFRE2FxoQciQlKBkdEUIzJiscEkQ3Ki8BUzU4JzkuH/xAAaAQEAAgMBAAAAAAAAAAAAAAAAAwQBAgUG/8QAMBEAAgIBBAEDAgQGAwEAAAAAAAECAxEEEiExQQUTUSIyQmGhsQYUcYHh8BUjM0P/2gAMAwEAAhEDEQA/ALwQAgBACAEB4TgE5wgIK56stVAXM7c1Eo9iAbWPE8PNSRrlIq26yqt4zl/kLlXr+qeSKOiiiHJ0ri8/IYUioXllKfqU39kSJm1bfZnb63sx7scbQP0z5qT2ofBXlrb3+LByyaku7Gl8l0naBxO3gJ7cPg1Wpvk8KTMqXVl4cxslPdZJGO3tdhrgR8Qntwfg2eo1MHhy5/sSlLrq7Q4E7IKgdSzZJ+W7yWrpiSR9QuX3ck/Qa7t85Da2KWld7342+W/yUbpa6LdfqNcvuWBmpaqCriEtNNHNGeD43AhRNNdl6M4zWYvJuWDYEAIAQAgBACAEAIAJwgIa/aiobPHsyu7SoI9WFhGfj0C3jByK1+phT338FeXnUVxu5LZpeyh5QxEhvx6/FWY1xice7VWW9vj4Ilblcgr3qKGgLoKYNmqRx91nj9FpKaXBf02hlbiUuF+pEDVVQyibGxu3UkkvlkHqjJ9kDuWnuPBc/wCPg55f2/CIeetmrJw+vlkmZnezawMdAOAWmW+y5GqNaxBYJGfU9wkGzB2VPGNzWxsyQPE/RbObK0dBUuZcs9ttbPWTF9xvElPTt4gS7LnnoMfr/gJt9sXVRrj/ANVeWMsV8tDGCNlazAGPWLj5lS7onMlpNQ3lxJi1XSSB4qrZVlp96J2Q7x5H4rLSkQ5spl5TH7T+tYapzae6hsEx3CYbo3ePQ+Xgq86sco6en16l9NnDHBpBAI4dyhOieoAQAgBACAEAIBT1Zqptv2qKgIdV4w9/KL6lS117uWc/V6xV/RDv9iupZHyyOkle58jjlzid7j3q0uOjjttvLMUMEBqm8OoY20tK7FRIMud/xt+p3qOcscHR0OmVj3y6X6iTzyoTtAgBACAEBtppvs87JRHHKWHOxIMtPiERrOO6LjnA42zVNJUbMdWPsz84B4sPx5fFTRsXTONd6fOPMOV+pPghzcjBBHEc1Ic9rDwNGldVSW1zaWvc59HwDjvdF9QorK0+V2XtNrHW9s+v2LIie2Rgexwc1wy0tOQQqp2k0+UZoZBACAEAIBa1hqD/AEmmFPTEfbZRlvPs2+99FLXDc+SlrNT7Udse3+hWTiS4lxJJOSSc5KtHDPEAIBA1SYzfKgxP28hu1vzsuAwR5KCb5PQaLPsJMiVoW8ggBACAEGQQEzYbE+5ntptqOlacZHF/cPqt4w3FPVatUrC5kO9LTQ0lOyCnjEcTBgNCnSS4Rw7LJWScpdm7ghoNmiNQfZJWWyrd/DSHELz/AC3Hl4HyUNsM/UjoaHU7H7c+ixR0VY7J6gBACA5blWxW6imq5z6kTdrHU8gO8rKWXg0ssVcXJ+Cn7hWzXCslqqh2ZJHZPQDkB3K7FYWDzlljsk5PycyyaAgNFfMaehqJmnDo43OHjhYfRJVHdZGP5lY7zyc53TiXH9yqx6cunTWg7Tb6KIV9JFWVz2gyvmG2Gk8mg7gAuZbqZTl9PCOjVp4RjmXZNVXo+0tVN+8tEUZPEwudGf7SEV9i8kbpg/BHu9FWl3OyI6xo90VTsee9b/zVhr7ETqpfRrpSmcD/AKc6b/zzveD8CcLD1Fj8mVRBHfV6M03VUjqZ9mo2MIwHRRBj2+DhvytFdNPOTLrj8FEapssmn79V2x7zIISDHIR+NhGWnx5HvBXRrnvjkpyW14GPRkpfaCwnIjlcB3A7/wByrNbyjheoxSuz8onVIUAQAgLR0XeTdLb2c7s1VPhsmeLhyd/nRVLY7Wd3RX+7DD7QxKMuAgBAIXpHuW3LBbY3eq0drLjmd4aP3+SsUR/Ecn1G3lVr+okqc5gIAQGmsi7eknh9+NzR44WH0b1S22J/Ag6at9VdbxRRUUDpXCVkj+QaxrgSSeSp2SUYts9VCLlLCPoM1NNTTsNRUQw53/ePDf1XIjCT6R1LJxS5ZIQVtJUu2aaqgmPSOQOPkpHCS7RApxfTN61NjVPUQU7dqomjib1keGjzWVGT6RhyS7ZoiutumkEcVfSvedwa2ZpJ+GVs6prwYVkX5Kg9M1uqotRx3F0Dvsk0DImSjhttLsg9DvCuaaS24K133ZOfRsexZ9v/AJJXEfDd+xXQrXB531F5ux+ROrcoAgBAS+lrkbXeoJSfupD2cv8ASefwOCtLI7oljS2+1an46LbCpnoT1AeOIDSScAbyUBTN3rDX3SqqiciSVxb/AE+z5YV6KwsHmrZudjkcayRggBAbKeCSplEULC955BaznGEcy6JKqZ3S2VrLPfRhbjQSX9j2tbPHWdgT+VoJA8PWXI1c1La10e00cGk89knXaLsUEU9fe62sqJXNM08o5DmcAEho8lPHWWtKNUeEVpaWvLlY+WY2rROnK+SkuNor6l7IpWyt3h21suzjgCM4WZ665JwmjWOjqbUoMf1zi+KWqdH2y7XI3W5Vk0LWQtYWtwBgEniR3+Su0audUNkEVLtLGye+TIeg0fpC7U4fQ1tVLG5xY2UP9VxHEDLcFSy12oj2v0I/5OiX2sl9YUDqP0b3KknnfVdhSnYllaNo7JBaT3jA39yrQnuvUksZJ5Q21YznAn2mhmoLNQRzRFhdCHgnnnf+66tU4yX0s8xr67I3NzWE+jpUhSBACAEBb+mK019io53Oy/sw15/M3cf0VKaxJo9Fpp76oslFqTkdqOpNJYq6Zpw5sLg3xO4eZW0FmSIdRPZVKRTuMDCunnEsIEAIAQE3bHfZrPNUQ47Z8uxtcdkLk6+Tdij4wev/AIc08JQcn22/0PdHU7op7zId/b1bZASck/dNz55VSyWYxOxbDZfNf70T2oLbX3ayGmtdxdb5pMtlcG5ErC0tLHcxywRw39VPp7ow4mso5uoplJ5j2bNJWKPTlhgtok7aRjnOfLs4GTjc3u3BZ1F6tfCMUUyhzJkwqxYOa40cdwttZQzEtZVQPhMjfxM2mkZHfvUtNnty3EVte9YF3Rel67TzKiCsupqqFwcIaMNxGwucCX79+1u3AbhklWbtTCS+ldkFWnnF/U+js15GZNGXmNjS5zqR4aO/kqtP/oizYm4tEFAA+zVNLJ6zaaMOicd+MDh5LfTTavTXkm9d00P5Nv4X7EKu2eABACAEBYfo1qC+21VOT/tTBw7g4fUFVrlymdj02WYSXwxwUJ0Rf128s01Uge05g/uH0UlX3lTXPFDKsVs4IIAQAgJK0VEYElHUO2Yp+DvddyVLW0Ocd0e0dv0TXrS3bZdP9/8AJPWenfSsnjkZsu285G8EYxlcds9jfKM2pRJ6idmMt6FZRSsXJ0LY0MDI0e035oZwzIHIyEMHqA5bkwyUFQwN29qNwDepwmcG1eN6z1kT60tttA+mLgaqceuAfwtVvR0ylNTfSKfr3qMPbdMe3x/b/JBrrnjQQAgBAOnozfipr4+RYx3mVBf4On6a+ZIf1XOsL2vW501Ofdew/wBwUlX3FPX/APgyrVbOECAEAIAQE3pytcKk00sjix7fUDnZ2SOnwXP11K2b0juejapxt9qb4fX9RspH7MuDwduXLj2emmso7i4N3uIHiVsQmowRPdt449CsGyk0bGubwaRu5ArJqZICC1dW/ZbcIo3lss7gAQcEAbyf0HxVvR1qc8tcI5fquodVW2Lw3/rEckkkk5J4k8110sHmG2+WeIYBACAEA5ejRv8AG1zuQiaPNQX9I6Xpq+qRYCrnXInV0Jm03XtAyWx7f/qQ79lvW8SRX1cc0yKjVw88CAEAIAQGTHFjw5ji1wIII4go0msMzGTi1JPlDlari2ugEjcCVu57RyPXwXB1FDpl+R7bQa2Oqrz+JdonYpBLGD8DlRImawzB1PG520YoD3mPesmcm5rQ0YaAPAIamFRPFTwPmneGMYMklbRi5PCI7LI1wcpcJFd3e4Pudc+ofkM/DGz3W/Xqu3TUqoKJ5DV6l6ixzfXg4lKVgQAgBAeoB89GcJFPXzkbnSNYPgMn9Qq9/aR1vTY/TJjqoDpmM8bZoZIn/he0tPgUMNZWCk6iB1NUS07xh0Tyw+IOFfznk8w47W4/BrQwCAEAIAygN1DVfZ61nZyhsxacNzvI8OYVXWr/AKWdv+H4btak+sMb7ZeoXuAlIiedxB4HwXE6PYXaSS65RPtIc0Oacg78rYovh4OerrqekH3rxtcmDeSsm8KpzfCEzU90fUuhErxFE5x2Iy7AcR+pXQ9P5cjj/wAQU+3GuMee8kMukeXBACAEAIAQFraKpPsmnabIw6bMx/7cPLCqWvMjv6OGylfnyTqjLQICtNf240l4FUxv3VU3JPR43H9irVMsrBxNfVts3Lz+4rqUoggBAeOcGNLnEBoGSTyQyuXgVbxqSR21HQO2IxuMvtO8Oiy1hHQp0qXM+zVomOeqvbql2S2KN204nmdwVLXTSr2vyel9Gqfv7kuEiwo4+0JXHPUN4Oyhp6hz3MjJxjgHkBGQ2zhHlokqe24Oagg/lasZKs9RxiIselS3vnstNVQx5bSSHtAPZa4cfAED5q/6dNKbi/JxvUYSlBS+BFtN3qqYbJcZI249R5/Q8l2sHnrKYT67Gqjq4ayLtIXcNxaeLStGsHOsrcHhm9YNAQAgOy0UL7lc6ejZ/MeNo9G+0fllaylhZJKq/cmolyxsEbGsaMNaAAOgVI9IlhYMkMggInU9qF3tUlOAO2b68JPJ4zj57x8VvCW1lfU0+7W158FSPa5jnMe0tc04cDxBVw8/hrhmKGAQCzq2tkDm0bHBrCNp+HDLj0xxAWyL+krWN7FstBGCsl0e9J11BLTMoqWJsE7d7oyfxnm4HmuLq6bIy3S5R6z0vV6eVftwW1rx8jTEzYbhUjpN5JK0/wC8/wDp/dYZW1P2olVgpnHdbhR22jfPcJGMh/CWuGdvd+EDmT0UlVU7JbYdkV1sK4Nz6KZuL6KWvmlttIaSmectiLs4+nhyXpaYyjBKbyzzlsoym3FYRts88kNfGI8Yf6rgSACFtLGCtfFSg8jYojlggBAWD6PrOYKd1ynbiScbMQPJnX4nHyCrWzy8HX9Pp2x9x+RyUJ0gQAgBAImvLBguu1IzdxqWjl+f6/NT1T8M5Wu03/1h/crKtv8ARUpLWO7d/SPgPjwVnBTr005d8IgK6/VtVlrXCCM+zHx+fFbYLkNPCH5kLJGdovaTtLGPJaUvDBkvJ43omHH4NzHuY5r43FrmnLXNOCD3LLSawzVNp5RYuj9WUFaY6C/E09QcNjq2nDJD0d7p7+B7lQs0NfcTp1+ramK5af8AVFm2myU/bP8AvZfw93XwVWWlgvLJv+TttWGkRWsNQ2XS7TD61ZcSMsptvAb3vI/CPMqWrQxm+eiCzXTSwin7vdqy8Vjqquk2nHc1rRhsY6NHIefVdSuuFSxFYObZZOx5m8kVUVTId3F/TPBbSlgxGLZwkPndtzcuCj5ZJnb0SVHda6jwIZ3Fg9h/rDzW2CvOqE+0T1DqaCTDayMwu5vbvb9R5rGCpPSSX2PI76Rs4v8AVNkDg6hiOZJGnc78oPU+ShsntRjTaZ2TxJcLsthjWsY1rGhrWjAA4AKod5LHBkgBACAEBi5oLSDvB4g80BSPpI9G77a6a66fhL6De6alYMmn72jm3u5eHC3VdniRBOryiswcjOc94VggBYBg9gd4o0bJ4NYc6N2CMha5wbYUjcHNeNy2NGmuxs0/rq+2q2z26nqWljmBsMsg2nwDmG//AHOFr7UZPLM72lwQksjnOfNM8ue47T5HnJJPMnqpeiNZycE9Y55LIBge9zWjlngkUccs1MiA3neVhIy5ZNi2NQWDAyaJ0fX6trxHBtQUMbv4irI3M/K3q49OXE9DHZYoL8ySENx9E2W1UVmt0NvtsAhpoRhrRvyeJJPMk7yVScnJ5ZZxjg71gyCAEAIAQAgPCgK01z6K6a6ukr9PmOjrXEukgduimPX8rvLu5qeu5x4l0RTrT5RTV0tlfZ6t1JdKSWmnaT6sjcbQ6tPBw7wrUWpLKIJJrs5Fk1AgEYIyhk0uYWHMfyWMY6Nt2ezbBUtj2i/OccFlSMOHwYSPkqXescM6LDyzbiJm1oaMBZSNG8nqyYPWhz3NaxrnuccNa0ZLj0A5lYMrksjRXoprrkWVmohJRUZwRTDdNJ4+4PPwUFl6XESWFWeZF026gpbZSRUdBBHBTxDDI4xgAKq228snSwdSwZBACAEAIAQAgBAB3oDiutot14pTTXSjhqoT7MrA7B6g8j3hZTcejDWStL96GaeQvl0/cHwOO8QVfrs8A4bx8cqeOof4kRSpXgQ7p6PdVWwky2p9QwfzKRwlB8APW8lNG2D8kbrkhcqaappX7FVTTwP92aJzD8it8p9GuGjmIjLsktJHes4MbjZG10hDYmlxPAMBJKZwY5ZOW3R+pLoR9jstYWk425YzE35vwtZTjHtm+yXwOVk9DVzqHNffK+GkjPGKm+8f8yAB5qKWoX4USKn5LN03ouw6cAdbqJpqAMGqm9eU/wDY8PAYCryslLtksYqPQwgYWhsCAEAIAQAgBACAEAIAQAgBACA8cA4YcAR0KA0mipCcmlgJ6mMLOWDbHHHGMRsawdGjCwDJACAEAIAQAgBACAEB/9k="
                    }
                    alt="profile"
                    className="rounded-full h-10 w-10 object-cover"
                  ></img>
                </button>
                {open && (
                  <ul className="absolute bg-slate-600 text-white font-medium text-sm text-center rounded-md py-2 px-6 cursor-pointer opacity-80 mt-1 top-full right-0 w-44 z-50">
                    <li onClick={() => setOpen(!open)}>
                      <Link
                        className="hover:bg-red-800 hover:font-bold hover:px-1 rounded-md"
                        to="/profile"
                      >
                        Profile
                      </Link>
                    </li>
                    <hr />
                    <li onClick={() => setOpen(!open)}>
                      <Link
                        className="hover:bg-red-800 hover:font-bold rounded-md"
                        to="/create-listing"
                      >
                        Create Listing
                      </Link>
                    </li>
                    <hr />
                    <li onClick={() => setOpen(!open)}>
                      <Link
                        className="hover:bg-red-800 hover:font-bold hover:px-1 rounded-md"
                        to="/userListings"
                      >
                        Your Listings
                      </Link>
                    </li>
                    <hr />
                    <li onClick={() => setOpen(!open)}>
                      <button
                        className="hover:bg-red-800 hover:font-bold hover:px-1 rounded-md"
                        type="button"
                        onClick={handleLogOut}
                      >
                        Log Out
                      </button>
                    </li>
                  </ul>
                )}
              </div>
            ) : (
              <Link to="/login">
                <li className="text-slate-700 hover:underline">Login</li>
              </Link>
            )}
          </ul>
        </div>
      </header>
    </>
  );
}

export default Navbar;
