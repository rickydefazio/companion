import Chat from './components/Chat';

export default async function Home() {
  return (
    <main className='hero min-h-screen bg-base-200'>
      <div className='hero-content text-center'>
        <div className='max-w-md'>
          <h1 className='text-6xl font-bold'>
            Comp<span className='text-primary'>a</span>n
            <span className='text-primary'>i</span>on
          </h1>
          <p className='py-6'>
            An artificially intelligent platonic partner. We will learn, plan,
            and execute on your goals together.
          </p>

          <Chat />
        </div>
      </div>
    </main>
  );
}
