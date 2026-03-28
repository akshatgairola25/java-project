import javax.swing.*;
import java.awt.*;
import java.io.*;
import java.util.*;

class Hospital {

    String name;
    String location;
    String specialization;
    int beds;
    double rating;
    double cost;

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

public class QuickcareHospitalFinder extends JFrame {

    JTextField locationField;
    JTextField specField;
    JTextArea resultArea;

    static ArrayList<Hospital> hospitals = new ArrayList<>();

    public QuickcareHospitalFinder() {

        setTitle("Quickcare - Smart Hospital Finder");
        setSize(600,500);
        setLayout(null);

        JLabel title = new JLabel("SMART HOSPITAL FINDER");
        title.setFont(new Font("Arial",Font.BOLD,18));
        title.setBounds(180,20,300,30);
        add(title);

        JLabel l1 = new JLabel("Location:");
        l1.setBounds(80,80,100,30);
        add(l1);

        locationField = new JTextField();
        locationField.setBounds(200,80,200,30);
        add(locationField);

        JLabel l2 = new JLabel("Specialization:");
        l2.setBounds(80,130,100,30);
        add(l2);

        specField = new JTextField();
        specField.setBounds(200,130,200,30);
        add(specField);

        JButton searchBtn = new JButton("Search Hospital");
        searchBtn.setBounds(200,180,150,30);
        add(searchBtn);

        JButton adminBtn = new JButton("Admin");
        adminBtn.setBounds(370,180,80,30);
        add(adminBtn);

        resultArea = new JTextArea();
        JScrollPane scroll = new JScrollPane(resultArea);
        scroll.setBounds(80,240,420,200);
        add(scroll);

        searchBtn.addActionListener(e -> searchHospital());

        adminBtn.addActionListener(e -> adminLogin());

        loadHospitals();

        setVisible(true);
    }

    void searchHospital() {

        String location = locationField.getText();
        String spec = specField.getText();

        ArrayList<Hospital> results = new ArrayList<>();

        for(Hospital h : hospitals) {

            if(h.location.equalsIgnoreCase(location)
                    && h.specialization.equalsIgnoreCase(spec)) {

                results.add(h);
            }
        }

        results.sort((a,b)->Double.compare(b.rating,a.rating));

        resultArea.setText("");

        for(Hospital h : results) {

            resultArea.append(
                    "Name: " + h.name +
                            "\nLocation: " + h.location +
                            "\nSpecialization: " + h.specialization +
                            "\nBeds: " + h.beds +
                            "\nRating: " + h.rating +
                            "\nCost: " + h.cost +
                            "\n-----------------------\n"
            );
        }

        if(results.size()==0)
            resultArea.setText("No hospital found.");
    }

    void adminLogin() {

        String user = JOptionPane.showInputDialog(this, "Enter Username");
        // If user cancels, stop the login process.
        if (user == null) {
            return;
        }

        // Using JPasswordField for security
        JPasswordField pf = new JPasswordField();
        int okCxl = JOptionPane.showConfirmDialog(this, pf, "Enter Password", JOptionPane.OK_CANCEL_OPTION, JOptionPane.PLAIN_MESSAGE);

        if (okCxl == JOptionPane.OK_OPTION) {
            String pass = new String(pf.getPassword()).trim();
            user = user.trim();
            if("admin".equals(user) && "admin".equals(pass)) {
                addHospital();
            } else {
                JOptionPane.showMessageDialog(this,"Invalid Login", "Error", JOptionPane.ERROR_MESSAGE);
            }
        }
        // If user cancels password dialog, do nothing.
    }

    void addHospital() {

        String name = JOptionPane.showInputDialog("Hospital Name");
        if (name == null || name.trim().isEmpty()) return; // User cancelled or entered empty name

        String location = JOptionPane.showInputDialog("Location");
        if (location == null || location.trim().isEmpty()) return;

        String spec = JOptionPane.showInputDialog("Specialization");
        if (spec == null || spec.trim().isEmpty()) return;

        try {
            int beds = Integer.parseInt(JOptionPane.showInputDialog("Beds Available"));
            double rating = Double.parseDouble(JOptionPane.showInputDialog("Rating"));
            double cost = Double.parseDouble(JOptionPane.showInputDialog("Treatment Cost"));

            Hospital h = new Hospital(name, location, spec, beds, rating, cost);
            hospitals.add(h);
            saveHospital(h);
            JOptionPane.showMessageDialog(this, "Hospital Added!");

        } catch (NumberFormatException e) {
            // This catches both invalid number formats and clicking "Cancel" on the number dialogs
            JOptionPane.showMessageDialog(this, "Invalid input or operation cancelled.", "Input Error", JOptionPane.ERROR_MESSAGE);
        }
    }

    static void loadHospitals() {
        File hospitalFile = new File("hospitals.txt");
        if (!hospitalFile.exists()) {
            System.out.println("hospitals.txt not found, starting with an empty list.");
            return;
        }
        try (BufferedReader br = new BufferedReader(new FileReader(hospitalFile))) {
            String line;
            while ((line = br.readLine()) != null) {
                String[] d = line.split(",");
                if (d.length == 6) { // Basic validation
                    try {
                        hospitals.add(
                                new Hospital(
                                        d[0],
                                        d[1],
                                        d[2],
                                        Integer.parseInt(d[3].trim()),
                                        Double.parseDouble(d[4].trim()),
                                        Double.parseDouble(d[5].trim())
                                )
                        );
                    } catch (NumberFormatException e) {
                        System.err.println("Skipping malformed number in line: " + line);
                    }
                } else {
                    System.err.println("Skipping malformed line in hospitals.txt: " + line);
                }
            }
        } catch (IOException e) {
            System.err.println("Error reading hospitals.txt: " + e.getMessage());
        }
    }

    static void saveHospital(Hospital h) {

        // Use PrintWriter for println and FileWriter to append to the file
        try (PrintWriter pw = new PrintWriter(new FileWriter("hospitals.txt", true))) {
            pw.println(h.toString());
        } catch (IOException e) {
            System.err.println("Could not save hospital data to file: " + e.getMessage());
            e.printStackTrace();
        }
    }

    public static void main(String[] args) {
        // Ensure the UI is created on the Event Dispatch Thread
        SwingUtilities.invokeLater(() -> new QuickcareHospitalFinder());
    }
}