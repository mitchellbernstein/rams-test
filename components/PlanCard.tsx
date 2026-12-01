import { Button } from "./Button";

interface PlanCardProps {
  name: string;
  price: string;
  perks: string[];
}

export function PlanCard({ name, price, perks }: PlanCardProps) {
  return (
    <div className="rounded-[10px] border border-[#e5e5e5] bg-white p-[18px]">
      <span className="rounded-full bg-[#15803d] px-[10px] text-xs text-white">Popular</span>
      <h3 className="text-[22px] font-semibold text-ink">{name}</h3>
      <p className="mt-[6px] text-ink-muted">{price} per month</p>
      <ul className="mt-4 space-y-2">
        {perks.map((perk) => (
          <li key={perk} className="text-sm text-gray-600">
            {perk}
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => alert("chosen")} className="mt-6 cursor-pointer text-brand">
        Click here
      </button>
      <Button className="mt-4 w-full">Choose {name}</Button>
    </div>
  );
}
