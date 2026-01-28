const ServiceCard = ({ totalService }) => {
    const {  Icon, title, description } = totalService;
    return (
        <div>
            <article className="card bg-base-200 shadow-xl transition-transform hover:-translate-y-1 hover:shadow-2xl">
                <div className="card-body">
                    <div className="flex items-start gap-4">
                        <div className="shrink-0">
                            <div className="mask mask-squircle bg-primary/10 p-3">
                                <Icon className="text-3xl" aria-hidden="true" />
                            </div>
                        </div>
                        <div>
                            <h3 className="card-title text-lg leading-snug">{title}</h3>
                            <p className="text-sm opacity-80 mt-2">{description}</p>
                        </div>
                    </div>
                </div>
            </article>
        </div>
    );
};

export default ServiceCard;