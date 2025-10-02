import personalData from '@/data/personal.json';

export default function Footer() {
    return (
        <footer className="border-t border-gray-100 mt-20">
            <div className="max-w-6xl mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
                    <div className="text-sm text-gray-500">
                        © 2024 {personalData.name}. Todos os direitos reservados.
                    </div>

                    <div className="flex space-x-6">
                        {Object.entries(personalData.social).map(([platform, url]) => (
                            <a
                                key={platform}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-gray-500 hover:text-black transition-colors capitalize"
                            >
                                {platform}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}