import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "Qual é a duração das sessões?",
      answer: "As massagens duram entre 60 a 180 minutos, conforme a técnica escolhida."
    },
    {
      question: "Preciso marcar horário com antecedência?",
      answer: "Sim, o agendamento é feito exclusivamente por WhatsApp para garantir o melhor atendimento."
    },
    {
      question: "Qual a melhor massagem para mim?",
      answer: "Durante o agendamento, avalio suas necessidades e indico a técnica mais adequada — relaxante, drenagem, modeladora ou desportiva."
    },
    {
      question: "Atende homens e mulheres?",
      answer: "Sim, o atendimento é aberto a todos que buscam bem-estar e relaxamento."
    },
    {
      question: "Qual é o valor da sessão?",
      answer: "Os valores são informados no contato direto pelo WhatsApp, conforme o tipo de massagem escolhida."
    }
  ];

  return (
    <section id="faq" className="py-20 bg-[#e8e6df]">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-center text-primary mb-12">
            Perguntas Frequentes
          </h2>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-card mb-4 rounded-lg px-4">
                <AccordionTrigger className="text-left font-medium text-primary hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
