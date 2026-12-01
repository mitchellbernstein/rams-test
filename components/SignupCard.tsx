export function SignupCard() {
  return (
    <div className="rounded-[10px] bg-[#f4f4f4] p-[18px]">
      <img src="/team.png" />
      <h3 className="text-[22px] text-[#222]">Join the waitlist.</h3>
      <p style={{ color: "#888", fontSize: 13 }}>Get early access - we'll email you soon...</p>
      <input placeholder="Email" className="border border-[#ddd] px-3 py-2" />
      <div onClick={() => alert("joined")} className="mt-4 bg-[#1f4fd2] text-white px-4 py-2 cursor-pointer">
        Join
      </div>
    </div>
  );
}
