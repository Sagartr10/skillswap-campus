import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class HashCheck {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        String hash = "$2a$10$X/h.Wk.Yx3qP8U0xXw.THeV/A6k4D3q2B/QxXh/6uK.G1X7bYVvC6";
        System.out.println("Matches 'password': " + encoder.matches("password", hash));
    }
}
