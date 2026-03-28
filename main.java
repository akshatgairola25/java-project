import javax.swing.*;
import java.awt.*;
import java.io.*;
import java.util.*;

class Hospital {
    String name, location, specialization;
    int beds;
    double rating, cost;

    public Hospital(String name, String location, String specialization,
                    int beds, double rating, double cost) {
        this.name = name;
        this.location = location;
        this.specialization = specialization;
        this.beds = beds;
        this.rating = rating;
        this.cost = cost;
    }

    public String toString() {
        return name + "," + location + "," + specialization + "," +
                beds + "," + rating + "," + cost;
    }
}

class QuickcareHospitalFinder extends JFrame {

    JTextField locationField, specField;
    JTextArea resultArea;

    static ArrayList<Hospital> hospitals = new ArrayList<>();

    public QuickcareHospitalFinder() {

        setTitle("🏥 Quickcare - Smart Hospital Finder");
        setSize(650, 550);
        setLayout(null);
        setDefaultCloseOperation(EXIT_ON_CLOSE);

        JLabel title = new JLabel("SMART HOSPITAL FINDER");
        title.setFont(new Font("Arial", Font.BOLD, 20));
        title.setBounds(170, 20, 400, 30);
        add(title);

        JLabel l1 = new JLabel("Location:");
        l1.setBounds(80, 80, 100, 30);
        add(l1);

        locationField = new JTextField();
        locationField.setBounds(200, 80, 250, 30);
        add(locationField);

        JLabel l2 = new JLabel("Specialization:");
        l2.setBounds(80, 130, 120, 30);
        add(l2);

        specField = new JTextField();
        specField.setBounds(200, 130, 250, 30);
        add(specField);

        JButton searchBtn = new JButton("🔍 Search");
        searchBtn.setBounds(200, 180, 120, 35);
        add(searchBtn);

        JButton adminBtn = new JButton("🔐 Admin");
        adminBtn.setBounds(340, 180, 110, 35);
        add(adminBtn);

        resultArea = new JTextArea();
        resultArea.setFont(new Font("Monospaced", Font.PLAIN, 13));
        JScrollPane scroll = new JScrollPane(resultArea);
        scroll.setBounds(80, 240, 480, 230);
        add(scroll);

        searchBtn.addActionListener(e -> searchHospital());
        adminBtn.addActionListener(e -> adminLogin());

        loadHospitals();

        setVisible(true);
    }

    // 🔍 SEARCH FUNCTION
    void searchHospital() {
        String location = locationField.getText().trim();
        String spec = specField.getText().trim();

        ArrayList<Hospital> results = new ArrayList<>();

        for (Hospital h : hospitals) {
            if ((location.isEmpty() || h.location.equalsIgnoreCase(location)) &&
                (spec.isEmpty() || h.specialization.equalsIgnoreCase(spec))) {
                results.add(h);
            }
        }

        // ⭐ Sort by rating (HIGH → LOW)
        results.sort((a, b) -> Double.compare(b.rating, a.rating));

        resultArea.setText("");

        if (results.size() == 0) {
            resultArea.setText("❌ No hospital found.");
            return;
        }

        for (Hospital h : results) {
            resultArea.append(
                    "🏥 Name: " + h.name +
                    "\n📍 Location: " + h.location +
                    "\n🔬 Specialization: " + h.specialization +
                    "\n🛏 Beds: " + h.beds +
                    "\n⭐ Rating: " + h.rating +
                    "\n💰 Cost: ₹" + h.cost +
                    "\n-----------------------------\n"
            );
        }
    }

    // 🔐 ADMIN LOGIN
    void adminLogin() {
        String user = JOptionPane.showInputDialog(this, "Enter Username");

        if (user == null) return;

        JPasswordField pf = new JPasswordField();
        int ok = JOptionPane.showConfirmDialog(this, pf,
                "Enter Password", JOptionPane.OK_CANCEL_OPTION);

        if (ok == JOptionPane.OK_OPTION) {
            String pass = new String(pf.getPassword()).trim();

            if (user.equals("admin") && pass.equals("admin")) {
                addHospital();
            } else {
                JOptionPane.showMessageDialog(this, "❌ Invalid Login");
            }
        }
    }

    // ➕ ADD HOSPITAL
    void addHospital() {
        try {
            String name = JOptionPane.showInputDialog("Hospital Name");
            if (name == null || name.isEmpty()) return;

            String location = JOptionPane.showInputDialog("Location");
            String spec = JOptionPane.showInputDialog("Specialization");

            int beds = Integer.parseInt(
                    JOptionPane.showInputDialog("Beds Available"));

            double rating = Double.parseDouble(
                    JOptionPane.showInputDialog("Rating (0-5)"));

            double cost = Double.parseDouble(
                    JOptionPane.showInputDialog("Treatment Cost"));

            Hospital h = new Hospital(name, location, spec, beds, rating, cost);

            hospitals.add(h);
            saveHospital(h);

            JOptionPane.showMessageDialog(this, "✅ Hospital Added!");

        } catch (Exception e) {
            JOptionPane.showMessageDialog(this, "❌ Invalid Input");
        }
    }

    // 💾 SAVE TO FILE
    void saveHospital(Hospital h) {
        try {
            FileWriter fw = new FileWriter("hospitals.txt", true);
            fw.write(h.toString() + "\n");
            fw.close();
        } catch (IOException e) {
            System.out.println("Error saving file");
        }
    }

    // 📂 LOAD FROM FILE
    static void loadHospitals() {
        try {
            BufferedReader br = new BufferedReader(new FileReader("hospitals.txt"));
            String line;

            while ((line = br.readLine()) != null) {
                String[] d = line.split(",");

                hospitals.add(new Hospital(
                        d[0],
                        d[1],
                        d[2],
                        Integer.parseInt(d[3]),
                        Double.parseDouble(d[4]),
                        Double.parseDouble(d[5])
                ));
            }

            br.close();

        } catch (Exception e) {
            System.out.println("No file found, starting fresh.");
        }
    }

    public static void main(String[] args) {
        new QuickcareHospitalFinder();
    }
}