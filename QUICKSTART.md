# 🚀 Quick Start Guide

Get your Invoice Generator up and running in under 5 minutes!

## ⚡ Quick Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

4. **Start creating invoices!** 🎉

## 🎯 First Steps

### Create Your First Invoice
1. Click "Create Invoice" (or use the form on the left on desktop)
2. Fill in the required fields:
   - **Client Name**: Who you're billing
   - **Description**: What service you provided
   - **Amount**: How much to charge
   - **Due Date**: When payment is due
3. Click "Create Invoice"

### View Your Dashboard
- See all invoices at a glance
- Track total amounts and payment status
- Filter by paid/unpaid status
- Search for specific invoices

### Manage Invoices
- Toggle payment status (paid/unpaid)
- Export invoices for printing
- Delete invoices when needed

## 🧪 Try Demo Data

Want to see the app in action? Add sample data:

1. Open your browser's Developer Console (F12)
2. Copy and paste the contents of `scripts/demo-data.js`
3. Press Enter
4. Refresh the page to see sample invoices

## 📱 Responsive Design

- **Desktop**: Side-by-side layout with form on left, dashboard on right
- **Mobile**: Tabbed interface for easy navigation
- **All devices**: Touch-friendly buttons and forms

## 🔧 Customization

The app uses Tailwind CSS for styling. You can easily customize:
- Colors in `tailwind.config.js`
- Component styles in `app/globals.css`
- Layout and spacing throughout the components

## 🚨 Troubleshooting

### Common Issues

**"Module not found" errors**
- Run `npm install` to ensure all dependencies are installed

**TypeScript errors**
- Make sure you have Node.js 18+ installed
- Check that all files are properly saved

**Styling not loading**
- Verify Tailwind CSS is properly configured
- Check that `globals.css` is imported in `layout.tsx`

### Still having issues?

1. Check the browser console for error messages
2. Ensure all files are in the correct directory structure
3. Try clearing your browser cache
4. Restart the development server

## 📚 Next Steps

Once you're comfortable with the basics:

1. **Customize the invoice template** in `InvoiceCard.tsx`
2. **Add new fields** to the invoice form
3. **Implement backend storage** for production use
4. **Add user authentication** for multi-user support
5. **Create custom invoice templates**

## 🆘 Need Help?

- Check the main [README.md](README.md) for detailed documentation
- Review the component code for implementation details
- Open an issue if you find bugs or need features

---

**Happy invoicing! 💼✨**
