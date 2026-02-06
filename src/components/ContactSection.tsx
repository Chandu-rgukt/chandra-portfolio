import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Code2, Copy, Check, ExternalLink } from 'lucide-react';

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "chandrasekharjnvnellore@gmail.com",
    href: "mailto:chandrasekharjnvnellore@gmail.com",
    color: "from-cyan-400 to-blue-500",
    copyable: true
  },
  {
    icon: Github,
    label: "GitHub",
    value: "Chandu-rgukt",
    href: "https://github.com/Chandu-rgukt",
    color: "from-gray-400 to-gray-600",
    copyable: false
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "chandra-sekhar-baddipudi",
    href: "https://www.linkedin.com/in/chandra-sekhar-baddipudi",
    color: "from-blue-400 to-blue-600",
    copyable: false
  },
  {
    icon: Code2,
    label: "LeetCode",
    value: "chandra_RGUKT",
    href: "https://leetcode.com/u/chandra_RGUKT/",
    color: "from-amber-400 to-orange-500",
    copyable: false
  }
];

const ContactCard = ({ contact, index }: { contact: typeof contactLinks[0]; index: number }) => {
  const [copied, setCopied] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (contact.copyable) {
      await navigator.clipboard.writeText(contact.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.a
        href={contact.href}
        target={contact.href.startsWith('mailto') ? undefined : '_blank'}
        rel="noopener noreferrer"
        className="block glass rounded-2xl p-6 relative overflow-hidden group"
        whileHover={{ scale: 1.02, y: -5 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        {/* Gradient hover effect */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-r ${contact.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
        />
        
        {/* Glow effect */}
        <motion.div
          className={`absolute -inset-1 bg-gradient-to-r ${contact.color} rounded-2xl blur-xl opacity-0`}
          animate={{ opacity: isHovered ? 0.2 : 0 }}
          transition={{ duration: 0.3 }}
        />

        <div className="relative flex items-center gap-4">
          {/* Icon */}
          <motion.div
            className={`w-12 h-12 rounded-xl bg-gradient-to-r ${contact.color} p-[1px]`}
            animate={{ rotate: isHovered ? [0, -5, 5, 0] : 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
              <contact.icon className="w-5 h-5 text-foreground" />
            </div>
          </motion.div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <span className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">
              {contact.label}
            </span>
            <span className="text-foreground font-medium truncate block">
              {contact.value}
            </span>
          </div>

          {/* Action button */}
          {contact.copyable ? (
            <motion.button
              onClick={handleCopy}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {copied ? (
                <Check className="w-4 h-4 text-green-400" />
              ) : (
                <Copy className="w-4 h-4 text-muted-foreground" />
              )}
            </motion.button>
          ) : (
            <motion.span
              className="p-2"
              animate={{ x: isHovered ? 5 : 0 }}
            >
              <ExternalLink className="w-4 h-4 text-muted-foreground" />
            </motion.span>
          )}
        </div>
      </motion.a>
    </motion.div>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-card/50 via-transparent to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-purple/5 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="text-primary text-sm uppercase tracking-[0.3em] mb-4 block"
          >
            Get in Touch
          </motion.span>
          <h2 className="section-title gradient-text mb-6">
            Contact
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Let's connect and build something amazing together.
          </p>
        </motion.div>

        {/* Contact grid */}
        <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {contactLinks.map((contact, index) => (
            <ContactCard key={contact.label} contact={contact} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <motion.a
            href="mailto:chandrasekharjnvnellore@gmail.com"
            className="inline-flex items-center gap-3 btn-primary text-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Mail className="w-5 h-5" />
            Send me a message
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
