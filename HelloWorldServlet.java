import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.PrintWriter;

// 1. Map the URL: This servlet lives at http://localhost:8080/hello
@WebServlet("/hello")
public class HelloWorldServlet extends HttpServlet {

    // 2. Handle GET requests
    protected void doGet(HttpServletRequest request, HttpServletResponse response) 
            throws IOException {
        
        // 3. Set the content type so the browser knows it's HTML
        response.setContentType("text/html");

        // 4. Write the response body
        PrintWriter out = response.getWriter();
        out.println("<html><body>");
        out.println("<h1>Hello, CS Sophomores!</h1>");
        out.println("<p>The server time is: " + new java.util.Date() + "</p>");
        out.println("</body></html>");
    }
}
