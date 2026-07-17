import Button from './Button';

export default function BottomNav() {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-3 bg-white rounded-full px-8 py-2 shadow-[0_1px_2px_0_rgba(5,26,36,0.1),0_4px_12px_0_rgba(5,26,36,0.12),0_16px_32px_0_rgba(5,26,36,0.12),inset_0_1px_1px_0_rgba(255,255,255,0.6)]">
        <span className="font-serif text-2xl font-semibold text-[#051A24]">
          V
        </span>
        <Button variant="primary" href="https://halaskastudio.com/./book">
          Start a chat
        </Button>
      </div>
    </div>
  );
}
