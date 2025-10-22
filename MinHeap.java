import java.util.ArrayList;

public class MinHeap {
    private ArrayList<Integer> heap;
    public MinHeap() {
        heap = new ArrayList<>();
    }
    private int getLeftIndex(int i) {
        return 2 * i + 1;
    }
    private int getRightIndex(int i) {
        return 2 * i + 2;
    }
    private int getParentIndex(int i) {
        return (i - 1) / 2;
    }
    public void insert(int val) {
        heap.add(val);
        heapifyUp(heap.size() - 1);
    }
    private void heapifyUp(int i) {
        while (i > 0) {
            int parentIndex = getParentIndex(i);
            if (heap.get(i) < heap.get(parentIndex)) {
                int temp = heap.get(i);
                heap.set(i, heap.get(parentIndex));
                heap.set(parentIndex, temp);
                i = parentIndex;
            } else {
                break;
            }
        }
    }
    public Integer extractMin() {
        if (heap.size() == 0) {
            return null;
        }
        int min = heap.get(0);
        int lastIndex = heap.size() - 1;
        heap.set(0, heap.get(lastIndex));
        heap.remove(lastIndex);
        heapifyDown(0);
        return min;
    }
    private void heapifyDown(int i) {
        int size = heap.size();
        int smallest = i;
        int left = getLeftIndex(i);
        int right = getRightIndex(i);
        if (left < size && heap.get(left) < heap.get(smallest)) {
            smallest = left;
        }
        if (right < size && heap.get(right) < heap.get(smallest)) {
            smallest = right;
        }
        if (smallest != i) {
            int temp = heap.get(i);
            heap.set(i, heap.get(smallest));
            heap.set(smallest, temp);
            heapifyDown(smallest);
        }
    }
    // ✅ Added peek() method
    public Integer peek() {
        if (heap.size() == 0) {
            return null;
        }
        return heap.get(0);
    }
    public ArrayList<Integer> getHeap() {
        return heap;
    }
    public static void main(String[] args) {
        MinHeap heap = new MinHeap();
        heap.insert(4);
        heap.insert(10);
        heap.insert(5);
        heap.insert(20);
        heap.insert(1);
        heap.insert(0);
        System.out.println("Initial Heap: " + heap.getHeap());
        System.out.println("Peek Min Element: " + heap.peek()); 
        System.out.println("Extracted Min: " + heap.extractMin());
        System.out.println("Heap after extraction: " + heap.getHeap());
    }
}
